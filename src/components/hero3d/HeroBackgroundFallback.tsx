import { Box } from "@mui/material";

/**
 * Instant fallback rendering the photorealistic AI robot hero image with gentle
 * breathing zoom while the lazy Three.js 3D AI Earth chunk loads, or when WebGL
 * is unavailable / prefers-reduced-motion is enabled.
 */
function HeroBackgroundFallback() {
  return (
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
      <Box
        component="img"
        src={`${import.meta.env.BASE_URL}images/hero-ai-robot.jpg`}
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
          "@keyframes lco-robot-zoom": {
            "0%, 100%": { transform: "scale(1.0)" },
            "50%": { transform: "scale(1.06)" },
          },
          animation: "lco-robot-zoom 15s ease-in-out infinite",
          "@media (prefers-reduced-motion: reduce)": {
            animation: "none",
          },
        }}
      />
    </Box>
  );
}

export default HeroBackgroundFallback;
