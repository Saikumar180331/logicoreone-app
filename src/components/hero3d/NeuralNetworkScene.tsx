import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { createGlowTexture, createSeededRandom } from "./sceneUtils";

interface NeuralNetworkSceneProps {
  center: [number, number, number];
  isMobile: boolean;
  reducedMotion: boolean;
}

interface Edge {
  a: THREE.Vector3;
  b: THREE.Vector3;
}

function NeuralNetworkScene({
  center,
  isMobile,
  reducedMotion,
}: NeuralNetworkSceneProps) {
  "use no memo";

  const groupRef = useRef<THREE.Group>(null);
  const pulsePointsRef = useRef<THREE.Points>(null);

  const glowTexture = useMemo(() => createGlowTexture(96), []);

  const nodeCount = isMobile ? 32 : 76;
  const maxDistance = isMobile ? 2.15 : 1.95;
  const pulseCount = isMobile ? 16 : 44;

  const pulseStatesRef = useRef<
    Array<{
      edgeIndex: number;
      progress: number;
      speed: number;
      reverse: boolean;
    }>
  >([]);

  const { nodeGeometry, lineGeometry, edges, pulseGeometry, initialPulseStates } =
    useMemo(() => {
      const rand = createSeededRandom(2026);
      const nodes: THREE.Vector3[] = [];
      const positions = new Float32Array(nodeCount * 3);
      const nodeColors = new Float32Array(nodeCount * 3);

      const palette = [
        new THREE.Color("#38BDF8"),
        new THREE.Color("#60A5FA"),
        new THREE.Color("#8B5CF6"),
        new THREE.Color("#22D3EE"),
      ];

      // Distribute nodes in a layered orbital cloud around the AI core
      for (let i = 0; i < nodeCount; i++) {
        const u = rand();
        const v = rand();
        const theta = 2 * Math.PI * u;
        const phi = Math.acos(2 * v - 1);
        const radius = 2.4 + rand() * 3.1;

        const x = radius * Math.sin(phi) * Math.cos(theta) * 1.15;
        const y = radius * Math.cos(phi) * 0.82;
        const z = radius * Math.sin(phi) * Math.sin(theta) * 0.9;

        const vec = new THREE.Vector3(x, y, z);
        nodes.push(vec);

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        const color = palette[Math.floor(rand() * palette.length)];
        nodeColors[i * 3] = color.r;
        nodeColors[i * 3 + 1] = color.g;
        nodeColors[i * 3 + 2] = color.b;
      }

      const nGeo = new THREE.BufferGeometry();
      nGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      nGeo.setAttribute("color", new THREE.BufferAttribute(nodeColors, 3));

      // Build synaptic edges between neighboring nodes
      const builtEdges: Edge[] = [];
      const lineCoords: number[] = [];
      const lineColors: number[] = [];

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dist = nodes[i].distanceTo(nodes[j]);
          if (dist < maxDistance) {
            builtEdges.push({ a: nodes[i], b: nodes[j] });
            lineCoords.push(
              nodes[i].x,
              nodes[i].y,
              nodes[i].z,
              nodes[j].x,
              nodes[j].y,
              nodes[j].z
            );

            const fade = Math.max(0.18, 1 - dist / maxDistance);
            const cA = new THREE.Color(
              nodeColors[i * 3],
              nodeColors[i * 3 + 1],
              nodeColors[i * 3 + 2]
            ).multiplyScalar(fade);
            const cB = new THREE.Color(
              nodeColors[j * 3],
              nodeColors[j * 3 + 1],
              nodeColors[j * 3 + 2]
            ).multiplyScalar(fade);

            lineColors.push(cA.r, cA.g, cA.b, cB.r, cB.g, cB.b);
          }
        }
      }

      const lGeo = new THREE.BufferGeometry();
      lGeo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(lineCoords, 3)
      );
      lGeo.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(lineColors, 3)
      );

      // Prepare data-flow pulses traveling across real synaptic edges
      const actualPulses = Math.min(pulseCount, Math.max(builtEdges.length, 0));
      const pCoords = new Float32Array(actualPulses * 3);
      const states = Array.from({ length: actualPulses }, () => ({
        edgeIndex: Math.floor(rand() * Math.max(builtEdges.length, 1)),
        progress: rand(),
        speed: 0.22 + rand() * 0.42,
        reverse: rand() > 0.5,
      }));

      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pCoords, 3));

      return {
        nodeGeometry: nGeo,
        lineGeometry: lGeo,
        edges: builtEdges,
        pulseGeometry: pGeo,
        initialPulseStates: states,
      };
    }, [nodeCount, maxDistance, pulseCount]);

  useEffect(() => {
    pulseStatesRef.current = initialPulseStates.map((s) => ({ ...s }));
  }, [initialPulseStates]);

  useEffect(() => {
    return () => {
      glowTexture.dispose();
      nodeGeometry.dispose();
      lineGeometry.dispose();
      pulseGeometry.dispose();
    };
  }, [glowTexture, nodeGeometry, lineGeometry, pulseGeometry]);

  useFrame((_state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);

    if (groupRef.current) {
      groupRef.current.rotation.y += dt * 0.035;
      groupRef.current.rotation.x = Math.sin(performance.now() * 0.00018) * 0.08;
    }

    if (pulsePointsRef.current && edges.length > 0) {
      const states = pulseStatesRef.current;
      const attr = pulsePointsRef.current.geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;

      for (let i = 0; i < states.length; i++) {
        const p = states[i];
        p.progress += dt * p.speed;
        if (p.progress >= 1) {
          p.progress = 0;
          p.edgeIndex = (p.edgeIndex + 7) % edges.length;
        }
        const edge = edges[p.edgeIndex];
        const t = p.reverse ? 1 - p.progress : p.progress;
        attr.setXYZ(
          i,
          edge.a.x + (edge.b.x - edge.a.x) * t,
          edge.a.y + (edge.b.y - edge.a.y) * t,
          edge.a.z + (edge.b.z - edge.a.z) * t
        );
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef} position={center}>
      {/* Synaptic network connections */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.34}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Neural network nodes */}
      <points geometry={nodeGeometry}>
        <pointsMaterial
          map={glowTexture}
          vertexColors
          size={isMobile ? 0.19 : 0.22}
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Flowing intelligence data pulses */}
      <points ref={pulsePointsRef} geometry={pulseGeometry}>
        <pointsMaterial
          map={glowTexture}
          color="#E0F2FE"
          size={isMobile ? 0.28 : 0.34}
          transparent
          opacity={0.95}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default NeuralNetworkScene;
