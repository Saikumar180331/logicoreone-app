import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { createGlowTexture, createSeededRandom } from "./sceneUtils";

interface AIIntelligenceCoreProps {
  position: [number, number, number];
  scale: number;
  isMobile: boolean;
  reducedMotion: boolean;
}

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vec3 displaced = position;
    float wave =
      sin(position.x * 4.5 + uTime * 1.15) *
      cos(position.y * 4.5 - uTime * 0.9) *
      sin(position.z * 4.5 + uTime * 0.75);
    displaced += normal * wave * 0.045;

    vNormal = normalize(normalMatrix * normal);
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vWorldPosition;
  varying vec3 vLocalPos;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPosition);
    float fresnel = pow(1.0 - max(dot(viewDir, normalize(vNormal)), 0.0), 2.35);

    float flow = sin(vLocalPos.y * 5.2 - uTime * 1.4 + vLocalPos.x * 3.1) * 0.5 + 0.5;
    float pulse = sin(vLocalPos.z * 6.0 + uTime * 1.1) * 0.5 + 0.5;

    vec3 deepNavy = vec3(0.03, 0.08, 0.24);
    vec3 electricBlue = vec3(0.145, 0.388, 0.922);
    vec3 violet = vec3(0.486, 0.227, 0.929);
    vec3 cyan = vec3(0.133, 0.827, 0.933);
    vec3 softWhite = vec3(0.88, 0.96, 1.0);

    vec3 body = mix(deepNavy, electricBlue, 0.35 + 0.45 * flow);
    body = mix(body, violet, pulse * 0.42);
    vec3 color = mix(body, cyan, fresnel * 0.88);
    color += softWhite * pow(fresnel, 4.0) * 0.95;

    // Subtle energy latitude bands
    float bands = smoothstep(0.92, 1.0, sin(vLocalPos.y * 18.0 - uTime * 2.1) * 0.5 + 0.5);
    color += cyan * bands * 0.28;

    float alpha = 0.72 + fresnel * 0.28;
    gl_FragColor = vec4(color, alpha);
  }
`;

const HALO_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const HALO_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float rim = pow(clamp(0.68 - dot(vNormal, viewDir), 0.0, 1.0), 3.2);
    vec3 blueGlow = vec3(0.15, 0.45, 0.98);
    vec3 cyanGlow = vec3(0.12, 0.82, 0.95);
    vec3 col = mix(blueGlow, cyanGlow, rim);
    gl_FragColor = vec4(col, rim * 0.55);
  }
`;

function AIIntelligenceCore({
  position,
  scale,
  isMobile,
  reducedMotion,
}: AIIntelligenceCoreProps) {
  "use no memo";

  const coreMeshRef = useRef<THREE.Mesh>(null);
  const rootRef = useRef<THREE.Group>(null);
  const outerShellRef = useRef<THREE.Group>(null);
  const innerLatticeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Group>(null);
  const ring2Ref = useRef<THREE.Group>(null);
  const ring3Ref = useRef<THREE.Group>(null);

  const glowTexture = useMemo(() => createGlowTexture(128), []);

  const coreMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: CORE_VERTEX_SHADER,
        fragmentShader: CORE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  const haloMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: HALO_VERTEX_SHADER,
        fragmentShader: HALO_FRAGMENT_SHADER,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    []
  );

  const shellGeometry = useMemo(
    () => new THREE.IcosahedronGeometry(1.42, isMobile ? 1 : 2),
    [isMobile]
  );

  const shellWireGeometry = useMemo(
    () => new THREE.EdgesGeometry(shellGeometry),
    [shellGeometry]
  );

  const shellNodePositions = useMemo(() => {
    const pos = shellGeometry.attributes.position;
    const seen = new Set<string>();
    const coords: number[] = [];
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        coords.push(x, y, z);
      }
    }
    return new Float32Array(coords);
  }, [shellGeometry]);

  const shellNodesGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(shellNodePositions, 3)
    );
    return geo;
  }, [shellNodePositions]);

  // Orbital satellite beacon angles
  const satellites = useMemo(() => {
    const rand = createSeededRandom(42);
    return [
      { ring: 1, radius: 1.92, count: isMobile ? 2 : 4, color: "#67E8F9" },
      { ring: 2, radius: 2.32, count: isMobile ? 2 : 4, color: "#A78BFA" },
      { ring: 3, radius: 2.75, count: isMobile ? 1 : 3, color: "#60A5FA" },
    ].map((group) => ({
      ...group,
      angles: Array.from(
        { length: group.count },
        (_, i) => (i / group.count) * Math.PI * 2 + rand() * 0.4
      ),
    }));
  }, [isMobile]);

  useEffect(() => {
    return () => {
      glowTexture.dispose();
      coreMaterial.dispose();
      haloMaterial.dispose();
      shellGeometry.dispose();
      shellWireGeometry.dispose();
      shellNodesGeometry.dispose();
    };
  }, [
    glowTexture,
    coreMaterial,
    haloMaterial,
    shellGeometry,
    shellWireGeometry,
    shellNodesGeometry,
  ]);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const clampedDelta = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    if (coreMeshRef.current) {
      const mat = coreMeshRef.current.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = t;
    }

    if (rootRef.current) {
      rootRef.current.position.y = position[1] + Math.sin(t * 0.55) * 0.14;
      rootRef.current.rotation.y += clampedDelta * 0.08;
    }

    if (outerShellRef.current) {
      outerShellRef.current.rotation.y -= clampedDelta * 0.14;
      outerShellRef.current.rotation.x = Math.sin(t * 0.28) * 0.18;
    }

    if (innerLatticeRef.current) {
      innerLatticeRef.current.rotation.x += clampedDelta * 0.32;
      innerLatticeRef.current.rotation.z -= clampedDelta * 0.24;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += clampedDelta * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= clampedDelta * 0.15;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z += clampedDelta * 0.09;
    }
  });

  return (
    <group ref={rootRef} position={position} scale={scale}>
      {/* Soft additive radial backdrop glow behind core */}
      <sprite scale={[5.6, 5.6, 1]}>
        <spriteMaterial
          map={glowTexture}
          color="#2563EB"
          opacity={0.32}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>

      {/* Atmospheric outer halo */}
      <mesh material={haloMaterial}>
        <sphereGeometry args={[2.18, isMobile ? 24 : 40, isMobile ? 24 : 40]} />
      </mesh>

      {/* Primary custom-shader intelligence core sphere */}
      <mesh ref={coreMeshRef} material={coreMaterial}>
        <sphereGeometry args={[0.98, isMobile ? 32 : 56, isMobile ? 32 : 56]} />
      </mesh>

      {/* Inner crystalline octahedral lattice */}
      <mesh ref={innerLatticeRef}>
        <octahedronGeometry args={[0.64, 0]} />
        <meshBasicMaterial
          color="#E0F2FE"
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Inner bright spark */}
      <mesh>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshBasicMaterial color="#E0F2FE" transparent opacity={0.95} />
      </mesh>

      {/* Faceted rotating neural shell + glowing vertex nodes */}
      <group ref={outerShellRef}>
        <lineSegments geometry={shellWireGeometry}>
          <lineBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.36}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>
        <points geometry={shellNodesGeometry}>
          <pointsMaterial
            map={glowTexture}
            color="#67E8F9"
            size={isMobile ? 0.14 : 0.16}
            transparent
            opacity={0.9}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>

      {/* Holographic Orbital Ring 1 (Cyan) */}
      <group rotation={[Math.PI * 0.36, 0.25, 0]}>
        <group ref={ring1Ref}>
          <mesh>
            <torusGeometry args={[1.92, 0.012, 12, isMobile ? 64 : 110]} />
            <meshBasicMaterial
              color="#22D3EE"
              transparent
              opacity={0.62}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          {satellites[0].angles.map((angle, i) => (
            <mesh
              key={`r1-${i}`}
              position={[
                Math.cos(angle) * satellites[0].radius,
                Math.sin(angle) * satellites[0].radius,
                0,
              ]}
            >
              <sphereGeometry args={[0.055, 10, 10]} />
              <meshBasicMaterial color={satellites[0].color} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Holographic Orbital Ring 2 (Violet) */}
      <group rotation={[-Math.PI * 0.32, 0.52, 0.4]}>
        <group ref={ring2Ref}>
          <mesh>
            <torusGeometry args={[2.32, 0.01, 12, isMobile ? 64 : 110]} />
            <meshBasicMaterial
              color="#8B5CF6"
              transparent
              opacity={0.5}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          {satellites[1].angles.map((angle, i) => (
            <mesh
              key={`r2-${i}`}
              position={[
                Math.cos(angle) * satellites[1].radius,
                Math.sin(angle) * satellites[1].radius,
                0,
              ]}
            >
              <sphereGeometry args={[0.048, 10, 10]} />
              <meshBasicMaterial color={satellites[1].color} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Holographic Orbital Ring 3 (Wide Electric Blue) */}
      <group rotation={[Math.PI * 0.45, -0.34, 0.2]}>
        <group ref={ring3Ref}>
          <mesh>
            <torusGeometry args={[2.75, 0.008, 10, isMobile ? 64 : 120]} />
            <meshBasicMaterial
              color="#60A5FA"
              transparent
              opacity={0.32}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          {satellites[2].angles.map((angle, i) => (
            <mesh
              key={`r3-${i}`}
              position={[
                Math.cos(angle) * satellites[2].radius,
                Math.sin(angle) * satellites[2].radius,
                0,
              ]}
            >
              <sphereGeometry args={[0.042, 10, 10]} />
              <meshBasicMaterial color={satellites[2].color} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

export default AIIntelligenceCore;
