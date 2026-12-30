import { Box, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  minHeight?: number;
}

function PageHero({
  eyebrow,
  title,
  description,
  image,
  minHeight = 520,
}: PageHeroProps) {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: 460, md: minHeight },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "#020617",
      }}
    >
      {/* Background image */}
      <Box
        component="img"
        src={image}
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
          zIndex: 0,
        }}
      />

      {/* Dark overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(90deg, rgba(2,6,23,0.97) 0%, rgba(2,6,23,0.88) 42%, rgba(2,6,23,0.55) 72%, rgba(2,6,23,0.22) 100%)",
        }}
      />

      {/* Lightweight radial glow (replaces GPU-heavy animated blur(120px)) */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(600px circle at 32% 18%, rgba(37, 99, 235, 0.24), transparent 65%)",
        }}
      />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          sx={{
            maxWidth: 760,
            py: { xs: 9, md: 12 },
          }}
        >
          <Typography
            sx={{
              color: "#38BDF8",
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              fontWeight: 800,
              mb: 2,
            }}
          >
            {eyebrow}
          </Typography>

          <Typography
            component="h1"
            sx={{
              color: "#FFFFFF",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
              fontSize: { xs: "2.5rem", sm: "3.4rem", md: "4.4rem" },
              mb: 3,
            }}
          >
            {title}
          </Typography>

          <Typography
            sx={{
              color: "#CBD5E1",
              fontSize: { xs: "1rem", md: "1.15rem" },
              lineHeight: 1.8,
              maxWidth: 680,
            }}
          >
            {description}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default PageHero;
