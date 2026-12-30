import { Box, Button, Container, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { COMPANY_NAME } from "../../utils/constants";

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

const revealItem = {
  hidden: { opacity: 0, y: 36 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: REVEAL_EASE,
    },
  }),
};

function HomeCTASection() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        minHeight: { xs: 440, sm: 480, md: 540 },
        display: "flex",
        alignItems: "center",
        py: { xs: 10, md: 13 },
        backgroundColor: "#020617",
        borderTop: "1px solid rgba(56,189,248,0.18)",
        borderBottom: "1px solid rgba(139,92,246,0.20)",
      }}
    >
      {/* Full-bleed human-AI collaboration background with subtle breathing zoom */}
      <Box
        component="img"
        src={`${import.meta.env.BASE_URL}images/home-cta-human-ai.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 35%",
          zIndex: 0,
          willChange: "transform",
          "@keyframes lco-cta-bg-zoom": {
            "0%, 100%": { transform: "scale(1.0)" },
            "50%": { transform: "scale(1.07)" },
          },
          animation: "lco-cta-bg-zoom 16s ease-in-out infinite",
          "@media (prefers-reduced-motion: reduce)": {
            animation: "none",
          },
        }}
      />

      {/* Dark navy + blue/cyan/violet overlay preserving hands visibility & sharp text contrast */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 58% 62% at 50% 50%, rgba(2,6,23,0.72) 0%, rgba(2,6,23,0.56) 52%, rgba(2,6,23,0.84) 100%), linear-gradient(135deg, rgba(37,99,235,0.22) 0%, rgba(2,6,23,0.28) 50%, rgba(124,58,237,0.24) 100%)",
        }}
      />

      {/* Soft cyan glow halo behind centered message */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(500px circle at 50% 52%, rgba(34,211,238,0.16), transparent 68%)",
        }}
      />

      <Container maxWidth="md" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          sx={{
            textAlign: "center",
            mx: "auto",
          }}
        >
          {/* 1. First heading line */}
          <Typography
            component="h2"
            sx={{
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.08,
              fontSize: {
                xs: "2.15rem",
                sm: "2.85rem",
                md: "3.55rem",
              },
              mb: 3,
            }}
          >
            <Box
              component={motion.span}
              variants={revealItem}
              custom={0}
              sx={{
                display: "block",
                color: "#FFFFFF",
                textShadow: "0 6px 28px rgba(2,6,23,0.65)",
              }}
            >
              What Can We Build With AI?
            </Box>

            {/* 2. Second heading line with gradient */}
            <Box
              component={motion.span}
              variants={revealItem}
              custom={0.25}
              sx={{
                display: "block",
                mt: 0.6,
                background:
                  "linear-gradient(90deg, #60A5FA 0%, #A78BFA 52%, #22D3EE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 6px 24px rgba(37,99,235,0.28))",
              }}
            >
              Let&apos;s Discover the Possibilities.
            </Box>
          </Typography>

          {/* 3. Description */}
          <Typography
            component={motion.p}
            variants={revealItem}
            custom={0.5}
            sx={{
              color: "#E2E8F0",
              maxWidth: 680,
              mx: "auto",
              mb: 4.5,
              fontSize: { xs: "1.02rem", md: "1.14rem" },
              lineHeight: 1.8,
              textShadow: "0 4px 18px rgba(2,6,23,0.65)",
            }}
          >
            From innovative ideas to intelligent enterprise solutions, partner
            with {COMPANY_NAME} to turn your AI vision into reality.
          </Typography>

          {/* 4. CTA Button */}
          <Box
            component={motion.div}
            variants={revealItem}
            custom={0.75}
            sx={{ display: "inline-block" }}
          >
            <Button
              component={Link}
              to="/contact"
              variant="contained"
              size="large"
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 4,
                py: 1.6,
                fontSize: "1.02rem",
                fontWeight: 700,
                borderRadius: "12px",
                color: "#FFFFFF",
                background:
                  "linear-gradient(90deg, #06B6D4 0%, #2563EB 52%, #7C3AED 100%)",
                boxShadow:
                  "0 14px 36px rgba(37,99,235,0.42), 0 0 24px rgba(34,211,238,0.22)",
                transition:
                  "transform 0.28s ease, box-shadow 0.28s ease, filter 0.28s ease",
                "&:hover": {
                  background:
                    "linear-gradient(90deg, #0891B2 0%, #1D4ED8 52%, #6D28D9 100%)",
                  transform: "translateY(-3px) scale(1.02)",
                  boxShadow:
                    "0 18px 46px rgba(37,99,235,0.58), 0 0 36px rgba(34,211,238,0.42)",
                  filter: "brightness(1.06)",
                },
              }}
            >
              Let&apos;s Build With AI
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default HomeCTASection;
