import { lazy, Suspense, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Typography,
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { Link } from "react-router-dom";

import { motion } from "framer-motion";

import HeroBackgroundFallback from "../hero3d/HeroBackgroundFallback";

const HeroBackground3D = lazy(() => import("../hero3d/HeroBackground3D"));

function HeroSection() {
  const [heroElement, setHeroElement] = useState<HTMLElement | null>(null);

  return (
    <Box
      ref={setHeroElement}
      sx={{
        position: "relative",

        minHeight: {
          xs: 560,
          sm: 620,
          md: 700,
        },

        display: "flex",
        alignItems: "center",

        overflow: "hidden",

        backgroundColor: "#020617",
      }}
    >
      {/* Lazy-loaded cinematic 3D AI background with instant CSS/SVG fallback */}
      <Suspense fallback={<HeroBackgroundFallback />}>
        <HeroBackground3D heroElement={heroElement} />
      </Suspense>

      {/* Left-weighted readability scrim keeping the right-side 3D AI core vivid */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",

          inset: 0,

          zIndex: 1,

          pointerEvents: "none",

          background:
            "linear-gradient(90deg, rgba(2,6,23,0.86) 0%, rgba(2,6,23,0.62) 26%, rgba(2,6,23,0.16) 44%, rgba(2,6,23,0.0) 58%)",
        }}
      />

      {/* Subtle bottom atmospheric glow & smooth transition into next section */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",

          inset: 0,

          zIndex: 1,

          pointerEvents: "none",

          background:
            "radial-gradient(600px circle at 18% 95%, rgba(37,99,235,0.20), transparent 65%), linear-gradient(180deg, rgba(2,6,23,0) 78%, rgba(2,6,23,0.85) 100%)",
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 2,
        }}
      >
        <Box
          sx={{
            py: {
              xs: 7,
              md: 12,
            },

            maxWidth: {
              xs: "100%",
              md: 900,
            },
          }}
        >
          <Box
            component={motion.div}
            initial={{
              opacity: 0,
              x: -45,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <Chip
              icon={<AutoAwesomeIcon />}
              label="Next-Gen AI Engineering"
              sx={{
                mb: 3,

                color: "#FFFFFF",

                fontWeight: 700,

                backgroundColor:
                  "rgba(255,255,255,0.08)",

                backdropFilter: "blur(16px)",

                border:
                  "1px solid rgba(255,255,255,0.18)",

                "& .MuiChip-icon": {
                  color: "#38BDF8",
                },
              }}
            />

            <Typography
              component="h1"
              sx={{
                color: "#FFFFFF",

                fontWeight: 800,

                letterSpacing: "-0.045em",

                lineHeight: 1.03,

                fontSize: {
                  xs: "2.2rem",
                  sm: "3.4rem",
                  md: "4.6rem",
                },
              }}
            >
              Engineering Intelligence

              <Box
                component="span"
                sx={{
                  display: "block",

                  background:
                    "linear-gradient(90deg,#60A5FA,#8B5CF6,#22D3EE)",

                  WebkitBackgroundClip: "text",

                  WebkitTextFillColor:
                    "transparent",
                }}
              >
                For the Next Era
              </Box>
            </Typography>

            <Typography
              sx={{
                mt: 3,

                color: "#CBD5E1",

                maxWidth: 700,

                fontSize: {
                  xs: "1rem",
                  md: "1.14rem",
                },

                lineHeight: 1.8,
              }}
            >
              LogicoreOne builds advanced AI systems,
              generative applications, and autonomous
              agents that solve complex challenges,
              transform enterprise operations, and
              unlock new possibilities.
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                flexWrap: "wrap",
                gap: 2,
                mt: 4,
              }}
            >
              <Button
                component={Link}
                to="/ai-solutions"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{ width: { xs: "100%", sm: "auto" } }}
              >
                Explore AI Capabilities
              </Button>

              <Button
                component={Link}
                to="/contact"
                variant="outlined"
                size="large"
                sx={{
                  width: { xs: "100%", sm: "auto" },
                  color: "#FFFFFF",

                  borderColor:
                    "rgba(255,255,255,0.45)",

                  backdropFilter: "blur(10px)",

                  "&:hover": {
                    borderColor: "#FFFFFF",

                    backgroundColor:
                      "rgba(255,255,255,0.08)",
                  },
                }}
              >
                Contact Us
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
export default HeroSection;
