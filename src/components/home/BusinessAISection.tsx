import {
  Box,
  Chip,
  Container,
  Typography,
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";

import { motion } from "framer-motion";
import { COMPANY_NAME } from "../../utils/constants";

const benefits = [
  "Generative AI and autonomous agents for productivity",
  "Enterprise RAG for intelligent decision-making",
  "AI-powered automation for efficient workflows",
  "Predictive analytics for business growth",
  "Scalable, future-ready AI solutions",
];

function BusinessAISection() {
  return (
    <Box
      sx={{
        position: "relative",
        py: {
          xs: 8,
          md: 12,
        },
        overflowX: "clip",
        overflowY: "hidden",
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "radial-gradient(ellipse 55% 65% at 24% 50%, rgba(37,99,235,0.22), transparent 65%), linear-gradient(180deg, #07111F 0%, #050C1A 100%)"
            : "radial-gradient(ellipse 50% 60% at 22% 50%, rgba(37,99,235,0.08), transparent 65%), #F8FAFC",
      }}
    >
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "1.12fr 0.88fr",
            },
            alignItems: "center",
            gap: {
              xs: 5,
              lg: 9,
            },
          }}
        >
          {/* Highlighted Image Column (with sleek framed background) */}
          <Box
            component={motion.div}
            initial={{
              opacity: 0,
              x: -50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
            }}
            sx={{
              position: "relative",
              width: "100%",
              p: { xs: 1.5, md: 2 },
              borderRadius: { xs: 5, md: 7 },
              background: (theme) =>
                theme.palette.mode === "dark"
                  ? "linear-gradient(145deg, rgba(15,23,42,0.82) 0%, rgba(11,22,48,0.78) 55%, rgba(37,99,235,0.18) 100%)"
                  : "linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(238,242,255,0.90) 100%)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              border: (theme) =>
                theme.palette.mode === "dark"
                  ? "1px solid rgba(56,189,248,0.28)"
                  : "1px solid rgba(37,99,235,0.18)",
              boxShadow: (theme) =>
                theme.palette.mode === "dark"
                  ? "0 32px 90px rgba(0,0,0,0.52), 0 0 65px rgba(37,99,235,0.18)"
                  : "0 28px 75px rgba(37,99,235,0.14)",
            }}
          >
            <Box
              sx={{
                position: "relative",
                borderRadius: {
                  xs: 3.5,
                  md: 5,
                },
                overflow: "hidden",
                minHeight: {
                  xs: 420,
                  sm: 520,
                  md: 580,
                },
              }}
            >
              <Box
                component="img"
                src={`${import.meta.env.BASE_URL}images/business-ai-boardroom.jpg`}
                alt="Executive team collaborating with holographic AI dashboards and neural intelligence"
                loading="lazy"
                decoding="async"
                sx={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 42%",
                }}
              />
            </Box>
          </Box>

          {/* Clean, Concise Content Column (with full gradient border matching top accent) */}
          <Box
            component={motion.div}
            initial={{
              opacity: 0,
              x: 50,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
            }}
            sx={{
              position: "relative",
              maxWidth: 580,
              width: "100%",
              p: "2px",
              borderRadius: { xs: "18px", md: "24px" },
              background:
                "linear-gradient(135deg, #2563EB 0%, #7C3AED 50%, #06B6D4 100%)",
              boxShadow: (theme) =>
                theme.palette.mode === "dark"
                  ? "0 28px 75px rgba(0,0,0,0.44), 0 0 50px rgba(37,99,235,0.20)"
                  : "0 24px 60px rgba(37,99,235,0.14)",
            }}
          >
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: { xs: "16px", md: "22px" },
                p: { xs: 3.5, sm: 4.5, md: 5 },
                background: (theme) =>
                  theme.palette.mode === "dark"
                    ? "linear-gradient(145deg, #0F172A 0%, #0B1630 60%, #141B3A 100%)"
                    : "linear-gradient(145deg, #FFFFFF 0%, #F4F7FF 100%)",
              }}
            >
            <Chip
              icon={<AutoAwesomeIcon />}
              label="AI-Powered Business Transformation"
              sx={{
                mb: 2.5,
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#38BDF8" : "primary.main",
                fontWeight: 700,
                backgroundColor: (theme) =>
                  theme.palette.mode === "dark"
                    ? "rgba(56,189,248,0.12)"
                    : "rgba(37,99,235,0.08)",
                border: (theme) =>
                  theme.palette.mode === "dark"
                    ? "1px solid rgba(56,189,248,0.25)"
                    : "1px solid rgba(37,99,235,0.16)",
                "& .MuiChip-icon": {
                  color: (theme) =>
                    theme.palette.mode === "dark" ? "#38BDF8" : "primary.main",
                },
              }}
            />

            <Typography
              variant="h2"
              sx={{
                color: "text.primary",
                fontWeight: 800,
                letterSpacing: "-0.035em",
                lineHeight: 1.08,
                fontSize: {
                  xs: "2.2rem",
                  sm: "2.7rem",
                  md: "3.2rem",
                },
                mb: 2.5,
              }}
            >
              Transforming AI Innovation
              <Box
                component="span"
                sx={{
                  display: "block",
                  background:
                    "linear-gradient(90deg,#2563EB,#7C3AED,#06B6D4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Into Business Value
              </Box>
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",
                fontSize: "1.05rem",
                lineHeight: 1.75,
                mb: 3.5,
              }}
            >
              {COMPANY_NAME} turns generative AI, autonomous agents, and
              intelligent automation into practical solutions built for real
              enterprise growth.
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1.8,
              }}
            >
              {benefits.map((benefit) => (
                <Box
                  key={benefit}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.4,
                  }}
                >
                  <CheckCircleOutlinedIcon
                    sx={{
                      color: (theme) =>
                        theme.palette.mode === "dark"
                          ? "#38BDF8"
                          : "primary.main",
                      fontSize: 20,
                      flexShrink: 0,
                    }}
                  />

                  <Typography
                    sx={{
                      color: "text.primary",
                      lineHeight: 1.5,
                      fontSize: "0.98rem",
                    }}
                  >
                    {benefit}
                  </Typography>
                </Box>
              ))}
            </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default BusinessAISection;
