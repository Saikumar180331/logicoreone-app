import {
  Box,
  Container,
  Typography,
} from "@mui/material";

import SearchIcon from "@mui/icons-material/Search";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import CodeIcon from "@mui/icons-material/Code";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import InsightsIcon from "@mui/icons-material/Insights";

import { motion } from "framer-motion";

const workflowSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the business challenge, workflow and opportunity.",
    icon: <SearchIcon />,
  },

  {
    number: "02",
    title: "Design",
    description:
      "Design the AI, automation and software architecture.",
    icon: <ArchitectureIcon />,
  },

  {
    number: "03",
    title: "Build",
    description:
      "Develop intelligent applications, integrations and workflows.",
    icon: <CodeIcon />,
  },

  {
    number: "04",
    title: "Deploy",
    description:
      "Launch secure, scalable solutions into production.",
    icon: <RocketLaunchIcon />,
  },

  {
    number: "05",
    title: "Optimize",
    description:
      "Measure outcomes and continuously improve performance.",
    icon: <InsightsIcon />,
  },
];

function AIWorkflowSection() {
  return (
    <Box
      sx={{
        position: "relative",

        py: {
          xs: 10,
          md: 14,
        },

        overflow: "hidden",

        background:
          "linear-gradient(145deg,#020617 0%,#07111F 55%,#0F172A 100%)",
      }}
    >
      {/* Background glow */}

      <Box
        sx={{
          position: "absolute",

          width: 600,
          height: 600,

          borderRadius: "50%",

          top: -300,
          right: -200,

          background:
            "rgba(37,99,235,0.20)",

          filter: "blur(130px)",
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}

        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              lg: "0.9fr 1.1fr",
            },

            gap: 7,

            alignItems: "center",

            mb: {
              xs: 8,
              md: 10,
            },
          }}
        >
          <Box
            component={motion.div}
            initial={{
              opacity: 0,
              x: -40,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
          >
            <Typography
              sx={{
                color: "#38BDF8",

                textTransform: "uppercase",

                fontWeight: 800,

                letterSpacing: "0.13em",

                mb: 2,
              }}
            >
              Intelligent Automation
            </Typography>

            <Typography
              component="h2"
              sx={{
                color: "#FFFFFF",

                fontWeight: 800,

                lineHeight: 1.08,

                fontSize: {
                  xs: "2.3rem",
                  md: "3.4rem",
                },

                mb: 3,
              }}
            >
              From Business Challenge to Intelligent Solution
            </Typography>

            <Typography
              sx={{
                color: "#94A3B8",

                fontSize: "1.08rem",

                lineHeight: 1.9,

                maxWidth: 620,
              }}
            >
              We combine strategy, AI engineering,
              automation and modern software development
              to turn ideas into scalable technology.
            </Typography>
          </Box>

          {/* Automation image */}

          <Box
            component={motion.div}
            initial={{
              opacity: 0,
              scale: 0.92,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
            sx={{
              position: "relative",

              height: {
                xs: 320,
                md: 430,
              },

              overflow: "hidden",

              borderRadius: 5,

              border:
                "1px solid rgba(255,255,255,0.12)",

              boxShadow:
                "0 30px 80px rgba(0,0,0,0.35)",
            }}
          >
            <Box
              component="img"
              src={`${import.meta.env.BASE_URL}images/home-automation.jpg`}
              alt="Artificial intelligence automation workflow"
              loading="lazy"
              decoding="async"
              sx={{
                width: "100%",
                height: "100%",

                objectFit: "cover",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                inset: 0,

                background:
                  "linear-gradient(90deg,rgba(2,6,23,.25),rgba(2,6,23,.05))",
              }}
            />
          </Box>
        </Box>

        {/* Workflow */}

        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2,1fr)",
              lg: "repeat(5,1fr)",
            },

            gap: 2,
          }}
        >
          {workflowSteps.map((step, index) => (
            <Box
              key={step.title}
              component={motion.div}
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.08,
              }}
              sx={{
                position: "relative",

                p: 3,

                minHeight: 220,

                borderRadius: 4,

                background:
                  "rgba(15,23,42,0.68)",

                backdropFilter: "blur(18px)",

                border:
                  "1px solid rgba(148,163,184,0.15)",

                transition:
                  "transform 0.25s ease, border-color 0.25s ease",

                "&:hover": {
                  transform: "translateY(-7px)",

                  borderColor:
                    "rgba(56,189,248,0.60)",
                },
              }}
            >
              <Typography
                sx={{
                  position: "absolute",

                  top: 18,
                  right: 20,

                  color:
                    "rgba(148,163,184,0.20)",

                  fontSize: "2.5rem",

                  fontWeight: 800,
                }}
              >
                {step.number}
              </Typography>

              <Box
                sx={{
                  width: 48,
                  height: 48,

                  borderRadius: 3,

                  display: "flex",

                  alignItems: "center",

                  justifyContent: "center",

                  background:
                    "linear-gradient(135deg,#2563EB,#7C3AED)",

                  color: "#FFFFFF",

                  mb: 3,
                }}
              >
                {step.icon}
              </Box>

              <Typography
                variant="h6"
                sx={{
                  color: "#FFFFFF",

                  fontWeight: 700,

                  mb: 1.5,
                }}
              >
                {step.title}
              </Typography>

              <Typography
                sx={{
                  color: "#94A3B8",

                  lineHeight: 1.7,

                  fontSize: "0.92rem",
                }}
              >
                {step.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default AIWorkflowSection;