import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

interface HeroNetworkPlane3DProps {
  heroElement: HTMLElement | null;
  reducedMotion: boolean;
}

const IMAGE_URL = `${import.meta.env.BASE_URL}images/hero-ai-network-wide.jpg`;
const IMAGE_ASPECT = 1344 / 756; // exact 16:9

/**
 * Exact normalized (x, y from top-left, converted to WebGL UV bottom-left) coordinates
 * and isotropic radii (fraction of image height) of the circular AI spheres/nodes
 * inside public/images/hero-ai-network-wide.jpg.
 */
const NODE_CIRCLES: Array<{
  x: number;
  y: number;
  r: number;
  speed: number;
  color: [number, number, number];
}> = [
  // Center hero sphere
  { x: 0.625, y: 0.49, r: 0.068, speed: 0.62, color: [0.22, 0.88, 1.0] },
  // Bottom-left large cyan sphere
  { x: 0.44, y: 0.752, r: 0.072, speed: -0.48, color: [0.18, 0.92, 1.0] },
  // Lower-right large violet sphere
  { x: 0.72, y: 0.592, r: 0.06, speed: 0.55, color: [0.8, 0.42, 1.0] },
  // Far-right violet sphere
  { x: 0.84, y: 0.442, r: 0.052, speed: -0.68, color: [0.82, 0.46, 1.0] },
  // Mid-left violet sphere
  { x: 0.46, y: 0.452, r: 0.044, speed: 0.7, color: [0.76, 0.42, 1.0] },
  // Upper-left cyan sphere
  { x: 0.55, y: 0.39, r: 0.04, speed: -0.74, color: [0.24, 0.9, 1.0] },
  // Mid-right cyan/blue sphere
  { x: 0.708, y: 0.422, r: 0.038, speed: 0.78, color: [0.32, 0.8, 1.0] },
  // Upper-right cyan sphere
  { x: 0.785, y: 0.275, r: 0.04, speed: -0.64, color: [0.2, 0.9, 1.0] },
  // Upper-mid violet sphere
  { x: 0.71, y: 0.232, r: 0.038, speed: 0.62, color: [0.78, 0.44, 1.0] },
  // Top-right corner cyan sphere
  { x: 0.835, y: 0.18, r: 0.033, speed: -0.8, color: [0.28, 0.9, 1.0] },
  // Far-right upper violet sphere
  { x: 0.885, y: 0.312, r: 0.034, speed: 0.66, color: [0.76, 0.46, 1.0] },
  // Lower-left wireframe mini neural sphere
  { x: 0.495, y: 0.585, r: 0.056, speed: 0.38, color: [0.7, 0.48, 1.0] },
];

const NODE_COUNT = NODE_CIRCLES.length;

const FULLBLEED_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FULLBLEED_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uAspect;
  uniform float uImgAspect;
  uniform float uZoom;
  uniform vec2 uParallax;
  uniform vec4 uNodes[${NODE_COUNT}];      // (u, v, radiusHeightFrac, speed)
  uniform vec3 uNodeColors[${NODE_COUNT}]; // RGB tint per node ring

  varying vec2 vUv;

  vec2 rotate2D(vec2 p, float angle) {
    float c = cos(angle);
    float s = sin(angle);
    return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  }

  void main() {
    // True 16:9 full-bleed cover UV mapping (NO full-image rotation!)
    float ratio = uAspect / uImgAspect;
    vec2 coverScale = ratio > 1.0 ? vec2(1.0, 1.0 / ratio) : vec2(ratio, 1.0);
    vec2 uv = (vUv - 0.5) * coverScale / uZoom + 0.5 + uParallax;

    // On narrow mobile screens, shift view toward the right-side AI network cluster
    float mobileShift = smoothstep(1.0, 0.55, uAspect) * 0.16;
    uv.x += mobileShift;
    uv = clamp(uv, 0.001, 0.999);

    vec2 sampledUv = uv;
    vec3 ringOverlay = vec3(0.0);
    float pulseBoost = 0.0;

    // Rotate ONLY the circular AI spheres/nodes inside the image (isotropic perfect circles!)
    for (int i = 0; i < ${NODE_COUNT}; i++) {
      vec4 node = uNodes[i];
      vec2 deltaIso = vec2((uv.x - node.x) * uImgAspect, uv.y - node.y);
      float dist = length(deltaIso);
      float r = node.z;
      float angle = uTime * node.w;

      // Soft feathered rotation strictly inside each sphere
      float innerMask = 1.0 - smoothstep(r * 0.6, r * 0.94, dist);
      if (innerMask > 0.001) {
        vec2 rotatedIso = rotate2D(deltaIso, angle);
        vec2 rotatedUv = node.xy + vec2(rotatedIso.x / uImgAspect, rotatedIso.y);
        sampledUv = mix(sampledUv, rotatedUv, innerMask);
        pulseBoost += innerMask * (0.1 + 0.06 * sin(uTime * 1.9 + float(i)));
      }

      // Crisp counter-rotating holographic ring & sweeping arc around each sphere
      float ringDist = abs(dist - r * 1.04);
      float ringLine = smoothstep(0.004, 0.0007, ringDist);
      float outerRingDist = abs(dist - r * 1.22);
      float outerLine = smoothstep(0.003, 0.0006, outerRingDist);

      float theta = atan(deltaIso.y, deltaIso.x);
      float arcA = smoothstep(0.1, 0.95, sin(theta * 2.0 + angle * 2.3));
      float arcB = smoothstep(0.32, 0.86, sin(theta * 6.0 - angle * 1.8));

      ringOverlay += uNodeColors[i] * (ringLine * (0.38 + 0.62 * arcA) * 0.78);
      ringOverlay += uNodeColors[i] * (outerLine * arcB * 0.52);

      // Soft breathing energy glow per node
      float glow = exp(-dist * dist / (r * r * 0.95)) * (0.08 + 0.045 * sin(uTime * 1.6 + float(i) * 1.1));
      ringOverlay += uNodeColors[i] * glow;
    }

    vec3 color = texture2D(uTexture, clamp(sampledUv, 0.001, 0.999)).rgb;

    // Subtle energy shimmer traveling along bright fiber-optic pathways
    float lum = dot(color, vec3(0.299, 0.587, 0.114));
    float energyWave = sin((uv.x * 1.8 + uv.y * 0.9) * 15.0 - uTime * 2.1) * 0.5 + 0.5;
    float tubeMask = smoothstep(0.36, 0.88, lum);
    vec3 tubeTint = mix(vec3(0.18, 0.86, 1.0), vec3(0.74, 0.44, 1.0), uv.x);
    color += tubeTint * pow(energyWave, 6.0) * tubeMask * 0.24;

    color += color * pulseBoost + ringOverlay;

    gl_FragColor = vec4(color, 1.0);
  }
`;

function HeroNetworkPlane3D({
  heroElement,
  reducedMotion,
}: HeroNetworkPlane3DProps) {
  "use no memo";

  const { size } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const smoothedPointer = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  const placeholderTexture = useMemo(() => {
    const data = new Uint8Array([2, 6, 23, 255]);
    const tex = new THREE.DataTexture(data, 1, 1);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const nodeUniforms = useMemo(
    () =>
      NODE_CIRCLES.map(
        (n) => new THREE.Vector4(n.x, 1.0 - n.y, n.r, n.speed)
      ),
    []
  );

  const nodeColorUniforms = useMemo(
    () =>
      NODE_CIRCLES.map((n) => new THREE.Vector3(n.color[0], n.color[1], n.color[2])),
    []
  );

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTexture: { value: placeholderTexture },
          uTime: { value: 0 },
          uAspect: { value: Math.max(size.width / Math.max(size.height, 1), 0.1) },
          uImgAspect: { value: IMAGE_ASPECT },
          uZoom: { value: 1.0 },
          uParallax: { value: new THREE.Vector2(0, 0) },
          uNodes: { value: nodeUniforms },
          uNodeColors: { value: nodeColorUniforms },
        },
        vertexShader: FULLBLEED_VERTEX_SHADER,
        fragmentShader: FULLBLEED_FRAGMENT_SHADER,
        depthTest: false,
        depthWrite: false,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [placeholderTexture, nodeUniforms, nodeColorUniforms]
  );

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let active = true;
    let loadedTexture: THREE.Texture | null = null;

    loader.load(IMAGE_URL, (texture) => {
      if (!active) {
        texture.dispose();
        return;
      }
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      loadedTexture = texture;
      if (meshRef.current) {
        const mat = meshRef.current.material as THREE.ShaderMaterial;
        mat.uniforms.uTexture.value = texture;
      }
    });

    return () => {
      active = false;
      loadedTexture?.dispose();
      placeholderTexture.dispose();
      material.dispose();
    };
  }, [placeholderTexture, material]);

  // Subtle mouse parallax (disabled on touch / reduced motion)
  useEffect(() => {
    const isTouch =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (isTouch || reducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth - 0.5) * 0.014;
      pointerRef.current.y = -(event.clientY / window.innerHeight - 0.5) * 0.012;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [reducedMotion]);

  // Subtle scroll-responsive zoom drift
  useEffect(() => {
    if (!heroElement || reducedMotion) return;

    const proxy = { progress: 0 };
    const tween = gsap.to(proxy, {
      progress: 1,
      ease: "none",
      scrollTrigger: {
        trigger: heroElement,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      onUpdate: () => {
        scrollProgressRef.current = proxy.progress;
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [heroElement, reducedMotion]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material as THREE.ShaderMaterial;
    const aspect = state.size.width / Math.max(state.size.height, 1);
    mat.uniforms.uAspect.value = aspect;

    if (reducedMotion) {
      mat.uniforms.uZoom.value = 1.0;
      return;
    }

    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    mat.uniforms.uTime.value = t;

    // Smooth breathing zoom-in / zoom-out ONLY (full image stays completely upright)
    const breatheZoom = 1.04 + Math.sin(t * 0.45) * 0.04;
    const scrollZoom = scrollProgressRef.current * 0.07;
    mat.uniforms.uZoom.value = breatheZoom + scrollZoom;

    const smooth = 1 - Math.exp(-dt * 4);
    smoothedPointer.current.x = THREE.MathUtils.lerp(
      smoothedPointer.current.x,
      pointerRef.current.x,
      smooth
    );
    smoothedPointer.current.y = THREE.MathUtils.lerp(
      smoothedPointer.current.y,
      pointerRef.current.y + scrollProgressRef.current * 0.025,
      smooth
    );
    mat.uniforms.uParallax.value.set(
      smoothedPointer.current.x,
      smoothedPointer.current.y
    );
  });

  return (
    <mesh ref={meshRef} material={material} frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
    </mesh>
  );
}

export default HeroNetworkPlane3D;
