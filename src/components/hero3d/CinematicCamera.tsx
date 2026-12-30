import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

interface CinematicCameraProps {
  heroElement: HTMLElement | null;
  lookAtTarget: [number, number, number];
  isMobile: boolean;
  isTouch: boolean;
  reducedMotion: boolean;
}

/**
 * Single camera controller combining:
 * 1. Continuous smooth breathing zoom-in / zoom-out dolly.
 * 2. Subtle damped mouse parallax (disabled on touch / reduced motion).
 * 3. GSAP ScrollTrigger progress ref so scroll smoothly adjusts depth without fighting useFrame.
 */
function CinematicCamera({
  heroElement,
  lookAtTarget,
  isMobile,
  isTouch,
  reducedMotion,
}: CinematicCameraProps) {
  "use no memo";

  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);
  const currentLookAt = useRef(
    new THREE.Vector3(lookAtTarget[0], lookAtTarget[1], lookAtTarget[2])
  );

  useEffect(() => {
    if (isTouch || reducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [isTouch, reducedMotion]);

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
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const baseZ = isMobile ? 10.4 : 8.9;

    // Continuous smooth breathing zoom-in / zoom-out keeping the full artwork inside the viewport
    const breatheZ = reducedMotion ? 0 : Math.sin(t * 0.45) * 0.85;
    const breatheX = reducedMotion ? 0 : Math.sin(t * 0.21) * 0.32;
    const breatheY = reducedMotion ? 0 : Math.cos(t * 0.26) * 0.2;

    // Subtle cursor parallax
    const parallaxX = isTouch || reducedMotion ? 0 : pointerRef.current.x * 0.55;
    const parallaxY = isTouch || reducedMotion ? 0 : pointerRef.current.y * 0.35;

    // Scroll-responsive camera depth drift
    const scrollP = scrollProgressRef.current;
    const scrollZ = -scrollP * 1.45;
    const scrollY = scrollP * 0.75;

    const targetX = breatheX + parallaxX;
    const targetY = breatheY + parallaxY + scrollY;
    const targetZ = baseZ + breatheZ + scrollZ;

    const smoothing = 1 - Math.exp(-dt * 2.8);
    const cam = state.camera;
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetX, smoothing);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetY, smoothing);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, targetZ, smoothing);

    currentLookAt.current.set(
      THREE.MathUtils.lerp(
        currentLookAt.current.x,
        lookAtTarget[0] * 0.42 + parallaxX * 0.12,
        smoothing
      ),
      THREE.MathUtils.lerp(
        currentLookAt.current.y,
        lookAtTarget[1] + scrollP * 0.18,
        smoothing
      ),
      THREE.MathUtils.lerp(currentLookAt.current.z, lookAtTarget[2], smoothing)
    );

    cam.lookAt(currentLookAt.current);
  });

  return null;
}

export default CinematicCamera;
