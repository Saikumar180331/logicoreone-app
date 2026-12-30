import { Component, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Box } from "@mui/material";
import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import AIEarth3D from "./AIEarth3D";
import HeroBackgroundFallback from "./HeroBackgroundFallback";

gsap.registerPlugin(ScrollTrigger);

const ROBOT_IMAGE_URL = `${import.meta.env.BASE_URL}images/hero-ai-robot.jpg`;
const ROBOT_IMAGE_ASPECT = 1344 / 756; // exact 16:9

// Exact palm-above anchor measured from public/images/hero-ai-robot.jpg
const PALM_ANCHOR_X = 0.495;
const PALM_ANCHOR_Y = 0.492;
const EARTH_RADIUS_FRACTION = 0.142;

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully degrade to fallback if WebGL fails
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

interface HeroBackground3DProps {
  heroElement: HTMLElement | null;
}

function HeroBackground3D({ heroElement }: HeroBackground3DProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState<boolean>(() => detectWebGLSupport());
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  const [viewport, setViewport] = useState(() => ({
    isMobile: typeof window !== "undefined" ? window.innerWidth < 900 : false,
    isTouch:
      typeof window !== "undefined"
        ? window.matchMedia("(pointer: coarse)").matches
        : false,
    reducedMotion:
      typeof window !== "undefined"
        ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
        : false,
  }));

  useEffect(() => {
    const updateViewport = () => {
      setViewport({
        isMobile: window.innerWidth < 900,
        isTouch: window.matchMedia("(pointer: coarse)").matches,
        reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches,
      });
    };
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    window.addEventListener("resize", updateViewport, { passive: true });
    motionQuery.addEventListener("change", updateViewport);
    return () => {
      window.removeEventListener("resize", updateViewport);
      motionQuery.removeEventListener("change", updateViewport);
    };
  }, []);

  // Pause rendering when hero scrolls out of view
  useEffect(() => {
    if (!heroElement || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setIsVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0.01 }
    );
    observer.observe(heroElement);
    return () => observer.disconnect();
  }, [heroElement]);

  // Pause rendering when browser tab is hidden
  useEffect(() => {
    const handleVisibility = () => setIsTabActive(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibility);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  // Synchronized subtle zoom-in/zoom-out + scroll parallax on the UNIFIED stage
  // so the rotating 3D Earth NEVER drifts off the robot's outstretched palm!
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || viewport.reducedMotion) return;

    const breatheTween = gsap.fromTo(
      stage,
      { scale: 1.0 },
      {
        scale: 1.07,
        duration: 7.5,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      }
    );

    let scrollTween: gsap.core.Tween | null = null;
    if (heroElement) {
      scrollTween = gsap.to(stage, {
        yPercent: 5,
        ease: "none",
        scrollTrigger: {
          trigger: heroElement,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    return () => {
      breatheTween.kill();
      scrollTween?.scrollTrigger?.kill();
      scrollTween?.kill();
    };
  }, [heroElement, viewport.reducedMotion]);

  if (!webglReady || contextLost) {
    return <HeroBackgroundFallback />;
  }

  const shouldAnimate = isVisible && isTabActive && !viewport.reducedMotion;

  return (
    <CanvasErrorBoundary fallback={<HeroBackgroundFallback />}>
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          overflow: "hidden",
          pointerEvents: "none",
          backgroundColor: "#020617",
        }}
      >
        {/* Unified stage scales BOTH robot image and 3D Earth identically */}
        <Box
          ref={stageRef}
          sx={{
            position: "absolute",
            inset: 0,
            transformOrigin: "50% 50%",
            willChange: "transform",
          }}
        >
          {/* Photorealistic humanoid AI robot background (empty space above palm) */}
          <Box
            component="img"
            src={ROBOT_IMAGE_URL}
            alt=""
            fetchPriority="high"
            decoding="async"
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              display: "block",
            }}
          />

          {/* Genuine interactive rotating 3D AI Earth anchored precisely above the palm */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
            }}
          >
            <Canvas
              camera={{ position: [0, 0, 5], fov: 38 }}
              dpr={viewport.isMobile ? [1, 1.4] : [1, 1.75]}
              frameloop={shouldAnimate ? "always" : "demand"}
              gl={{
                antialias: true,
                alpha: true,
                powerPreference: "high-performance",
              }}
              onCreated={({ gl }) => {
                const canvas = gl.domElement;
                const handleLost = (event: Event) => {
                  event.preventDefault();
                  setContextLost(true);
                  setWebglReady(false);
                };
                canvas.addEventListener("webglcontextlost", handleLost, false);
              }}
            >
              <ambientLight intensity={1.15} color="#93C5FD" />
              <directionalLight
                position={[4, 3, 5]}
                intensity={1.7}
                color="#E0F2FE"
              />
              <pointLight
                position={[-2, -2, 2.5]}
                intensity={1.25}
                color="#7C3AED"
              />
              <pointLight
                position={[0, -3, 2]}
                intensity={1.4}
                color="#22D3EE"
              />

              <AIEarth3D
                anchorX={PALM_ANCHOR_X}
                anchorY={PALM_ANCHOR_Y}
                radiusFraction={EARTH_RADIUS_FRACTION}
                imgAspect={ROBOT_IMAGE_ASPECT}
                isMobile={viewport.isMobile}
                reducedMotion={viewport.reducedMotion}
              />
            </Canvas>
          </Box>
        </Box>
      </Box>
    </CanvasErrorBoundary>
  );
}

export default HeroBackground3D;
