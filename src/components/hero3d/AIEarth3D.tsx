import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

import { createGlowTexture, createSeededRandom } from "./sceneUtils";

interface AIEarth3DProps {
  /** Palm anchor in normalized hero image coordinates (0..1 from top-left) */
  anchorX: number;
  anchorY: number;
  /** Earth radius as a fraction of the rendered cover image height */
  radiusFraction: number;
  imgAspect: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

const HUBS: Array<[number, number]> = [
  [37.77, -122.42], // San Francisco
  [40.71, -74.0],   // New York
  [43.65, -79.38],  // Toronto
  [-23.55, -46.63], // São Paulo
  [51.5, -0.12],    // London
  [50.11, 8.68],    // Frankfurt
  [25.2, 55.27],    // Dubai
  [19.07, 72.88],   // Mumbai
  [1.35, 103.82],   // Singapore
  [35.68, 139.69],  // Tokyo
  [37.57, 126.97],  // Seoul
  [-33.86, 151.2],  // Sydney
  [-1.29, 36.82],   // Nairobi
];

const CONNECTIONS: Array<[number, number]> = [
  [0, 1], [1, 4], [1, 3], [0, 9], [4, 5], [5, 6],
  [6, 7], [7, 8], [8, 9], [9, 10], [8, 11], [4, 12],
  [12, 6], [2, 4], [3, 4], [0, 2], [5, 7],
];

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

/** Procedural translucent cloud swirl texture (zero HTTP requests). */
function createCloudTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, width, height);
    const rand = createSeededRandom(777);
    for (let i = 0; i < 160; i++) {
      const cx = rand() * width;
      const cy = rand() * height;
      const rx = 18 + rand() * 58;
      const ry = 8 + rand() * 20;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
      const alpha = 0.04 + rand() * 0.1;
      grad.addColorStop(0, `rgba(210, 240, 255, ${alpha})`);
      grad.addColorStop(1, "rgba(210, 240, 255, 0)");
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

const ATMO_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const ATMO_OUTER_FRAGMENT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float intensity = pow(clamp(0.68 - dot(vNormal, vViewDir), 0.0, 1.0), 3.0);
    vec3 col = mix(vec3(0.14, 0.48, 1.0), vec3(0.18, 0.90, 1.0), intensity);
    gl_FragColor = vec4(col, intensity * 0.92);
  }
`;

const ATMO_INNER_FRAGMENT = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    float rim = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 2.8);
    vec3 col = mix(vec3(0.22, 0.72, 1.0), vec3(0.64, 0.45, 1.0), rim * 0.4);
    gl_FragColor = vec4(col, rim * 0.58);
  }
`;

function AIEarth3D({
  anchorX,
  anchorY,
  radiusFraction,
  imgAspect,
  isMobile,
  reducedMotion,
}: AIEarth3DProps) {
  "use no memo";

  const { size, camera } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const earthSpinRef = useRef<THREE.Group>(null);
  const cloudRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const pulseRef = useRef<THREE.Points>(null);
  const motesRef = useRef<THREE.Points>(null);

  const glowTexture = useMemo(() => createGlowTexture(96), []);
  const cloudTexture = useMemo(() => createCloudTexture(), []);

  const earthMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#CBEAFE"),
        emissive: new THREE.Color("#22D3EE"),
        emissiveIntensity: 0.42,
        roughness: 0.62,
        metalness: 0.18,
      }),
    []
  );

  const outerAtmoMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ATMO_VERTEX,
        fragmentShader: ATMO_OUTER_FRAGMENT,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  const innerAtmoMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ATMO_VERTEX,
        fragmentShader: ATMO_INNER_FRAGMENT,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  // Build global neural network arcs, glowing hub nodes, and traveling data pulses
  const {
    nodeGeometry,
    arcGeometry,
    arcCurves,
    pulseGeometry,
    motesGeometry,
    initialPulseStates,
  } = useMemo(() => {
    const hubVecs = HUBS.map(([lat, lon]) => latLonToVector3(lat, lon, 1.018));
    const nCoords = new Float32Array(hubVecs.length * 3);
    hubVecs.forEach((v, i) => {
      nCoords[i * 3] = v.x;
      nCoords[i * 3 + 1] = v.y;
      nCoords[i * 3 + 2] = v.z;
    });
    const nGeo = new THREE.BufferGeometry();
    nGeo.setAttribute("position", new THREE.BufferAttribute(nCoords, 3));

    const lineCoords: number[] = [];
    const lineColors: number[] = [];
    const cyan = new THREE.Color("#22D3EE");
    const violet = new THREE.Color("#A78BFA");
    const curves: THREE.QuadraticBezierCurve3[] = [];

    for (const [aIdx, bIdx] of CONNECTIONS) {
      const a = hubVecs[aIdx];
      const b = hubVecs[bIdx];
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const lift = 1.18 + a.distanceTo(b) * 0.22;
      mid.normalize().multiplyScalar(lift);

      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      curves.push(curve);
      const pts = curve.getPoints(isMobile ? 16 : 24);
      for (let i = 0; i < pts.length - 1; i++) {
        lineCoords.push(
          pts[i].x,
          pts[i].y,
          pts[i].z,
          pts[i + 1].x,
          pts[i + 1].y,
          pts[i + 1].z
        );
        const c1 = cyan.clone().lerp(violet, i / pts.length);
        const c2 = cyan.clone().lerp(violet, (i + 1) / pts.length);
        lineColors.push(c1.r, c1.g, c1.b, c2.r, c2.g, c2.b);
      }
    }

    const aGeo = new THREE.BufferGeometry();
    aGeo.setAttribute("position", new THREE.Float32BufferAttribute(lineCoords, 3));
    aGeo.setAttribute("color", new THREE.Float32BufferAttribute(lineColors, 3));

    const rand = createSeededRandom(555);
    const pStates = curves.map((_, idx) => ({
      curveIdx: idx,
      t: rand(),
      speed: 0.35 + rand() * 0.45,
    }));
    const pCoords = new Float32Array(pStates.length * 3);
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pCoords, 3));

    // Soft floating digital energy motes rising from the robot's palm beneath the Earth
    const moteCount = isMobile ? 22 : 48;
    const mCoords = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      const ang = rand() * Math.PI * 2;
      const rad = 0.25 + rand() * 1.15;
      mCoords[i * 3] = Math.cos(ang) * rad;
      mCoords[i * 3 + 1] = -1.35 + rand() * 2.3;
      mCoords[i * 3 + 2] = Math.sin(ang) * rad * 0.6;
    }
    const mGeo = new THREE.BufferGeometry();
    mGeo.setAttribute("position", new THREE.BufferAttribute(mCoords, 3));

    return {
      nodeGeometry: nGeo,
      arcGeometry: aGeo,
      arcCurves: curves,
      pulseGeometry: pGeo,
      motesGeometry: mGeo,
      initialPulseStates: pStates,
    };
  }, [isMobile]);

  const pulseStatesRef = useRef<
    Array<{ curveIdx: number; t: number; speed: number }>
  >([]);

  useEffect(() => {
    pulseStatesRef.current = initialPulseStates.map((s) => ({ ...s }));
  }, [initialPulseStates]);

  // Load seamless 2:1 AI Earth texture
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let active = true;
    let loadedTex: THREE.Texture | null = null;

    loader.load(`${import.meta.env.BASE_URL}images/ai-earth-texture.jpg`, (texture) => {
      if (!active) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.wrapS = THREE.RepeatWrapping;
      texture.anisotropy = 4;
      loadedTex = texture;
      earthMaterial.map = texture;
      earthMaterial.emissiveMap = texture;
      earthMaterial.needsUpdate = true;
    });

    return () => {
      active = false;
      loadedTex?.dispose();
      glowTexture.dispose();
      cloudTexture.dispose();
      earthMaterial.dispose();
      outerAtmoMat.dispose();
      innerAtmoMat.dispose();
      nodeGeometry.dispose();
      arcGeometry.dispose();
      pulseGeometry.dispose();
      motesGeometry.dispose();
    };
  }, [
    glowTexture,
    cloudTexture,
    earthMaterial,
    outerAtmoMat,
    innerAtmoMat,
    nodeGeometry,
    arcGeometry,
    pulseGeometry,
    motesGeometry,
  ]);

  // Map exact object-fit: cover pixel position of robot palm into Three.js world space
  const placement = useMemo(() => {
    const w = Math.max(size.width, 1);
    const h = Math.max(size.height, 1);
    const viewAspect = w / h;

    // Rendered cover image dimensions in viewport pixels
    const drawW = viewAspect > imgAspect ? w : h * imgAspect;
    const drawH = viewAspect > imgAspect ? w / imgAspect : h;

    const offsetX = (w - drawW) * 0.5;
    const offsetY = (h - drawH) * 0.5;

    const px = offsetX + anchorX * drawW;
    const py = offsetY + anchorY * drawH;
    const radiusPx = radiusFraction * drawH;

    // Convert viewport pixels -> perspective world units at z = 0
    const persp = camera as THREE.PerspectiveCamera;
    const dist = persp.position.z;
    const vHeight = 2 * Math.tan((persp.fov * Math.PI) / 360) * dist;
    const vWidth = vHeight * viewAspect;

    const worldX = (px / w - 0.5) * vWidth;
    const worldY = (0.5 - py / h) * vHeight;
    const worldRadius = (radiusPx / h) * vHeight;

    return {
      position: [worldX, worldY, 0] as [number, number, number],
      radius: worldRadius,
    };
  }, [size.width, size.height, anchorX, anchorY, radiusFraction, imgAspect, camera]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (rootRef.current) {
      // Gentle levitation hover right above the robot's palm
      const floatY = reducedMotion ? 0 : Math.sin(t * 1.1) * placement.radius * 0.045;
      rootRef.current.position.set(
        placement.position[0],
        placement.position[1] + floatY,
        placement.position[2]
      );
      rootRef.current.scale.setScalar(placement.radius);
    }

    if (reducedMotion) return;

    // Continuous smooth planetary rotation of the AI Earth
    if (earthSpinRef.current) {
      earthSpinRef.current.rotation.y += dt * 0.24;
    }

    // Independently drifting cloud layer
    if (cloudRef.current) {
      cloudRef.current.rotation.y += dt * 0.31;
    }

    // Subtle counter-rotating holographic rings
    if (ringARef.current) {
      ringARef.current.rotation.z += dt * 0.28;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.z -= dt * 0.19;
    }

    // Live data pulses racing across continent-to-continent arcs
    if (pulseRef.current && arcCurves.length > 0) {
      const states = pulseStatesRef.current;
      const attr = pulseRef.current.geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      for (let i = 0; i < states.length; i++) {
        const s = states[i];
        s.t = (s.t + dt * s.speed) % 1;
        const pt = arcCurves[s.curveIdx].getPoint(s.t);
        attr.setXYZ(i, pt.x, pt.y, pt.z);
      }
      attr.needsUpdate = true;
    }

    // Soft rising particles from palm into the Earth halo
    if (motesRef.current) {
      const attr = motesRef.current.geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      for (let i = 0; i < attr.count; i++) {
        let y = attr.getY(i) + dt * 0.24;
        if (y > 1.25) y = -1.35;
        attr.setY(i, y);
      }
      attr.needsUpdate = true;
      motesRef.current.rotation.y += dt * 0.12;
    }
  });

  return (
    <group
      ref={rootRef}
      position={placement.position}
      scale={placement.radius}
    >
      {/* Subtle palm-light halo sprite behind Earth */}
      <sprite scale={[3.4, 3.4, 1]}>
        <spriteMaterial
          map={glowTexture}
          color="#38BDF8"
          opacity={0.44}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {/* Atmospheric outer glow halo */}
      <mesh material={outerAtmoMat}>
        <sphereGeometry args={[1.22, isMobile ? 28 : 48, isMobile ? 28 : 48]} />
      </mesh>

      {/* Axial tilt group (23.4°) containing rotating Earth + neural network */}
      <group rotation={[0.2, 0, -0.35]}>
        <group ref={earthSpinRef}>
          {/* Real 3D Planet Earth */}
          <mesh material={earthMaterial}>
            <sphereGeometry args={[1, isMobile ? 32 : 64, isMobile ? 32 : 64]} />
          </mesh>

          {/* Subtle front Fresnel blue/violet rim sheen */}
          <mesh material={innerAtmoMat}>
            <sphereGeometry
              args={[1.005, isMobile ? 28 : 48, isMobile ? 28 : 48]}
            />
          </mesh>

          {/* Independently rotating cloud veil */}
          <mesh ref={cloudRef}>
            <sphereGeometry
              args={[1.016, isMobile ? 24 : 40, isMobile ? 24 : 40]}
            />
            <meshBasicMaterial
              map={cloudTexture}
              transparent
              opacity={0.62}
              depthWrite={false}
            />
          </mesh>

          {/* Glowing neural network arcs across continents */}
          <lineSegments geometry={arcGeometry}>
            <lineBasicMaterial
              vertexColors
              transparent
              opacity={0.68}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </lineSegments>

          {/* Global AI hub nodes */}
          <points geometry={nodeGeometry}>
            <pointsMaterial
              map={glowTexture}
              color="#67E8F9"
              size={isMobile ? 0.1 : 0.115}
              transparent
              opacity={0.95}
              sizeAttenuation
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </points>

          {/* Flowing data pulses traveling along global neural arcs */}
          <points ref={pulseRef} geometry={pulseGeometry}>
            <pointsMaterial
              map={glowTexture}
              color="#FFFFFF"
              size={isMobile ? 0.12 : 0.15}
              transparent
              opacity={0.95}
              sizeAttenuation
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </points>
        </group>
      </group>

      {/* Holographic orbital rings around the AI Earth */}
      <group rotation={[Math.PI * 0.42, 0.24, 0.1]}>
        <mesh ref={ringARef}>
          <torusGeometry args={[1.38, 0.008, 10, isMobile ? 64 : 110]} />
          <meshBasicMaterial
            color="#22D3EE"
            transparent
            opacity={0.45}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      <group rotation={[-Math.PI * 0.36, -0.32, 0.2]}>
        <mesh ref={ringBRef}>
          <torusGeometry args={[1.56, 0.006, 8, isMobile ? 56 : 96]} />
          <meshBasicMaterial
            color="#A78BFA"
            transparent
            opacity={0.32}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Rising energy particles from the robot palm into the floating Earth */}
      <points ref={motesRef} geometry={motesGeometry}>
        <pointsMaterial
          map={glowTexture}
          color="#7DD3FC"
          size={isMobile ? 0.075 : 0.09}
          transparent
          opacity={0.72}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default AIEarth3D;
