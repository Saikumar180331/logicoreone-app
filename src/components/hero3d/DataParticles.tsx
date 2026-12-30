import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { createGlowTexture, createSeededRandom } from "./sceneUtils";

interface DataParticlesProps {
  isMobile: boolean;
  reducedMotion: boolean;
}

function DataParticles({ isMobile, reducedMotion }: DataParticlesProps) {
  "use no memo";

  const pointsRef = useRef<THREE.Points>(null);
  const glowTexture = useMemo(() => createGlowTexture(64), []);

  const geometry = useMemo(() => {
    const count = isMobile ? 95 : 260;
    const rand = createSeededRandom(9001);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color("#60A5FA"),
      new THREE.Color("#22D3EE"),
      new THREE.Color("#A78BFA"),
      new THREE.Color("#E0F2FE"),
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.35) * 18;
      positions[i * 3 + 1] = (rand() - 0.5) * 10;
      positions[i * 3 + 2] = (rand() - 0.5) * 12 - 1.5;

      const c = palette[Math.floor(rand() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [isMobile]);

  useEffect(() => {
    return () => {
      glowTexture.dispose();
      geometry.dispose();
    };
  }, [glowTexture, geometry]);

  useFrame((_state, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * 0.012;
    pointsRef.current.rotation.x -= dt * 0.004;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        map={glowTexture}
        vertexColors
        size={isMobile ? 0.095 : 0.115}
        transparent
        opacity={0.62}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default DataParticles;
