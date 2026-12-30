import { useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import { motion } from "framer-motion";

import { COMPANY_NAME } from "../../utils/constants";

const highlights = [
  "AI-Powered Data Analytics",
  "Predictive & Decision Intelligence",
  "Enterprise Knowledge Intelligence",
  "Business Intelligence & Visualization",
];

function DataIntelligenceSection() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * 10, y: ny * 8 });
  };

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        py: { xs: 9, md: 12 },
        overflowX: "clip",
        overflowY: "hidden",
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "radial-gradient(ellipse 58% 52% at 78% 48%, rgba(6,182,212,0.20), transparent 62%), radial-gradient(ellipse 52% 48% at 15% 28%, rgba(37,99,235,0.16), transparent 65%), linear-gradient(180deg, #061326 0%, #091D35 52%, #061326 100%)"
            : "radial-gradient(ellipse 55% 50% at 82% 50%, rgba(37,99,235,0.08), transparent 65%), linear-gradient(180deg, #FFFFFF 0%, #F1F5FF 55%, #F8FAFC 100%)",
        borderBottom: (theme) =>
          theme.palette.mode === "dark"
            ? "1px solid rgba(56,189,248,0.14)"
            : "1px solid rgba(37,99,235,0.08)",
      }}
    >
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "0.95fr 1.05fr" },
            alignItems: "center",
            gap: { xs: 5, lg: 8 },
          }}
        >
          {/* Left Side — Text Content */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            sx={{ maxWidth: 600 }}
          >
            <Typography
              sx={{
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#38BDF8" : "primary.main",
                fontWeight: 800,
                fontSize: "0.84rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                mb: 2,
              }}
            >
              DATA &amp; AI INTELLIGENCE
            </Typography>

            <Typography
              component="h2"
              sx={{
                color: "text.primary",
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.08,
                fontSize: { xs: "2.15rem", sm: "2.75rem", md: "3.25rem" },
                mb: 2.5,
              }}
            >
              From Data to
              <Box
                component="span"
                sx={{
                  display: "block",
                  background: (theme) =>
                    theme.palette.mode === "dark"
                      ? "linear-gradient(90deg, #60A5FA 0%, #A78BFA 55%, #22D3EE 100%)"
                      : "linear-gradient(90deg, #2563EB 0%, #7C3AED 55%, #06B6D4 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Actionable Intelligence
              </Box>
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",
                fontSize: { xs: "1rem", md: "1.08rem" },
                lineHeight: 1.85,
                mb: 3.5,
              }}
            >
              {COMPANY_NAME} transforms complex data into meaningful insights by
              combining artificial intelligence, advanced analytics and
              intelligent data platforms, empowering businesses to make informed
              decisions, anticipate opportunities and drive growth.
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              {highlights.map((item) => (
                <Box
                  key={item}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <CheckCircleOutlinedIcon
                    sx={{
                      color: (theme) =>
                        theme.palette.mode === "dark"
                          ? "#38BDF8"
                          : "primary.main",
                      fontSize: 22,
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    sx={{
                      color: "text.primary",
                      fontSize: "1rem",
                      fontWeight: 500,
                      lineHeight: 1.5,
                    }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          {/* Right Side — AI Business Intelligence Dashboard Image */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, x: 40, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setParallax({ x: 0, y: 0 })}
            sx={{
              position: "relative",
              maxWidth: { xs: "100%", lg: 600 },
              width: "100%",
              mx: "auto",
              p: "2px",
              borderRadius: { xs: "20px", md: "26px" },
              background:
                "linear-gradient(135deg, #22D3EE 0%, #2563EB 52%, #7C3AED 100%)",
              boxShadow: (theme) =>
                theme.palette.mode === "dark"
                  ? "0 30px 80px rgba(0,0,0,0.48), 0 0 55px rgba(34,211,238,0.22)"
                  : "0 26px 68px rgba(37,99,235,0.18)",
            }}
          >
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: { xs: "18px", md: "24px" },
                aspectRatio: "1 / 1",
                backgroundColor: "#020617",
              }}
            >
              <Box
                component="img"
                src={`${import.meta.env.BASE_URL}images/data-intelligence-dashboard.jpg`}
                alt="AI business intelligence dashboard transforming multi-source data streams into real-time insights"
                loading="lazy"
                decoding="async"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
                  transition: "transform 0.35s ease-out",
                  "@keyframes lco-di-zoom": {
                    "0%, 100%": { scale: "1.02" },
                    "50%": { scale: "1.08" },
                  },
                  animation: "lco-di-zoom 16s ease-in-out infinite",
                  "@media (prefers-reduced-motion: reduce)": {
                    animation: "none",
                    transform: "none",
                  },
                }}
              />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default DataIntelligenceSection;
