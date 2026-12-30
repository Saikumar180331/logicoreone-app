import * as THREE from "three";

/**
 * Generates a soft radial glow sprite texture procedurally on an offscreen canvas.
 * Avoids any external texture HTTP requests.
 */
export function createGlowTexture(size = 128): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const center = size / 2;
    const gradient = ctx.createRadialGradient(
      center,
      center,
      0,
      center,
      center,
      center
    );
    gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
    gradient.addColorStop(0.22, "rgba(186, 230, 253, 0.85)");
    gradient.addColorStop(0.48, "rgba(56, 189, 248, 0.32)");
    gradient.addColorStop(0.75, "rgba(124, 58, 237, 0.09)");
    gradient.addColorStop(1, "rgba(2, 6, 23, 0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/** Deterministic PRNG (Mulberry32) so StrictMode double-mounts match exactly. */
export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
