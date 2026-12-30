import {
  Box,
  Card,
  CardContent,
  Container,
  Typography,
} from "@mui/material";

import BusinessIcon from "@mui/icons-material/Business";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import DescriptionIcon from "@mui/icons-material/Description";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import DataObjectIcon from "@mui/icons-material/DataObject";

import { motion } from "framer-motion";

const useCases = [
  {
    title: "Business Automation",
    description:
      "Automate repetitive workflows and improve operational efficiency.",
    icon: <BusinessIcon />,
  },

  {
    title: "AI Customer Support",
    description:
      "Build intelligent agents that assist customers around the clock.",
    icon: <SupportAgentIcon />,
  },

  {
    title: "Document Intelligence",
    description:
      "Extract, classify and understand information from business documents.",
    icon: <DescriptionIcon />,
  },

  {
    title: "Predictive Analytics",
    description:
      "Use business data to identify patterns, trends and future opportunities.",
    icon: <AnalyticsIcon />,
  },

  {
    title: "Generative AI",
    description:
      "Create intelligent applications powered by modern language models.",
    icon: <AutoFixHighIcon />,
  },

  {
    title: "Data Platforms",
    description:
      "Turn fragmented data into reliable, actionable business intelligence.",
    icon: <DataObjectIcon />,
  },
];

function IndustriesSection() {
  return (
    <Box
      sx={{
        backgroundColor: "background.default",
      }}
    >
      {/* =========================================
          DATA & AI SECTION
      ========================================== */}

      <Container
        maxWidth="xl"
        sx={{
          py: {
            xs: 9,
            md: 14,
          },
        }}
      >
        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              lg: "1fr 1fr",
            },

            gap: {
              xs: 6,
              lg: 9,
            },

            alignItems: "center",
          }}
        >
          {/* Data & AI Content */}

          <Box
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
              duration: 0.6,
            }}
          >
            <Typography
              sx={{
                color: "primary.main",

                textTransform: "uppercase",

                fontWeight: 800,

                letterSpacing: "0.13em",

                mb: 2,
              }}
            >
              Data & AI
            </Typography>

            <Typography
              component="h2"
              sx={{
                color: "text.primary",

                fontWeight: 800,

                lineHeight: 1.08,

                fontSize: {
                  xs: "2.3rem",
                  md: "3.4rem",
                },

                mb: 3,
              }}
            >
              Turn Data Into{" "}
              <Box
                component="span"
                sx={{
                  background:
                    "linear-gradient(90deg, #2563EB, #7C3AED, #06B6D4)",

                  WebkitBackgroundClip: "text",

                  WebkitTextFillColor: "transparent",
                }}
              >
                Intelligence
              </Box>
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",

                lineHeight: 1.9,

                fontSize: "1.08rem",

                maxWidth: 600,
              }}
            >
              Modern businesses generate enormous amounts
              of data. We combine analytics, AI and modern
              data platforms to transform that information
              into insights that support smarter decisions.
            </Typography>
          </Box>

          {/* Data & AI Image */}

          <Box
            component={motion.div}
            initial={{
              opacity: 0,
              x: 45,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.7,
            }}
            sx={{
              height: {
                xs: 330,
                md: 470,
              },

              position: "relative",

              overflow: "hidden",

              borderRadius: 5,

              boxShadow:
                "0 30px 80px rgba(15,23,42,0.18)",
            }}
          >
            <Box
              component="img"
              src={`${import.meta.env.BASE_URL}images/home-data-ai.jpg`}
              alt="Data analytics and artificial intelligence"
              loading="lazy"
              decoding="async"
              sx={{
                width: "100%",
                height: "100%",

                objectFit: "cover",

                display: "block",
              }}
            />
          </Box>
        </Box>
      </Container>

      {/* =========================================
          BUSINESS USE CASES BACKGROUND SECTION
      ========================================== */}

      <Box
        sx={{
          position: "relative",

          minHeight: {
            xs: 440,
            md: 520,
          },

          display: "flex",

          alignItems: "center",

          overflow: "hidden",

          backgroundImage:
            `url("${import.meta.env.BASE_URL}images/business-use-cases-bg.jpg")`,

          backgroundSize: "cover",

          backgroundPosition: "center",

          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Dark overlay */}

        <Box
          sx={{
            position: "absolute",

            inset: 0,

            zIndex: 0,

            background:
              "linear-gradient(90deg, rgba(2,6,23,0.96) 0%, rgba(2,6,23,0.86) 38%, rgba(2,6,23,0.50) 70%, rgba(2,6,23,0.30) 100%)",
          }}
        />

        {/* Blue glow */}

        <Box
          sx={{
            position: "absolute",

            left: -150,
            bottom: -200,

            width: 550,
            height: 550,

            borderRadius: "50%",

            background:
              "rgba(37,99,235,0.20)",

            filter: "blur(120px)",

            zIndex: 0,
          }}
        />

        {/* Content */}

        <Container
          maxWidth="xl"
          sx={{
            position: "relative",

            zIndex: 2,
          }}
        >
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
            }}
            transition={{
              duration: 0.7,
            }}
            sx={{
              maxWidth: {
                xs: "100%",
                md: 720,
              },
            }}
          >
            {/* Small label */}

            <Typography
              sx={{
                color: "#38BDF8",

                textTransform: "uppercase",

                letterSpacing: "0.15em",

                fontWeight: 800,

                fontSize: {
                  xs: "0.78rem",
                  md: "0.88rem",
                },

                mb: 2,
              }}
            >
              Business Use Cases
            </Typography>

            {/* Main heading */}

            <Typography
              component="h2"
              sx={{
                color: "#FFFFFF",

                fontWeight: 800,

                lineHeight: 1.08,

                letterSpacing: "-0.035em",

                fontSize: {
                  xs: "2.3rem",
                  sm: "2.8rem",
                  md: "3.8rem",
                },

                mb: 3,
              }}
            >
              Where Intelligent Technology{" "}
              <Box
                component="span"
                sx={{
                  background:
                    "linear-gradient(90deg, #60A5FA, #8B5CF6, #22D3EE)",

                  WebkitBackgroundClip: "text",

                  WebkitTextFillColor: "transparent",
                }}
              >
                Creates Value
              </Box>
            </Typography>

            {/* Description */}

            <Typography
              sx={{
                color: "#CBD5E1",

                fontSize: {
                  xs: "1rem",
                  md: "1.15rem",
                },

                lineHeight: 1.9,

                maxWidth: 650,
              }}
            >
              AI is most valuable when it solves
              practical problems and improves how
              businesses operate.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* =========================================
          BUSINESS USE CASE CARDS
      ========================================== */}

      <Box
        sx={{
          py: {
            xs: 8,
            md: 11,
          },

          backgroundColor: "background.default",
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "grid",

              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              },

              gap: 3,
            }}
          >
            {useCases.map((item, index) => (
              <Box
                key={item.title}
                component={motion.div}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                }}
                sx={{
                  height: "100%",
                }}
              >
                <Card
                  sx={{
                    height: "100%",

                    backgroundColor:
                      "background.paper",

                    border: "1px solid",

                    borderColor: "divider",

                    transition:
                      "transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",

                    "&:hover": {
                      transform:
                        "translateY(-8px)",

                      borderColor:
                        "primary.main",

                      boxShadow:
                        "0 22px 55px rgba(37,99,235,0.14)",
                    },
                  }}
                >
                  <CardContent
                    sx={{
                      p: 4,
                    }}
                  >
                    {/* Icon */}

                    <Box
                      sx={{
                        width: 56,
                        height: 56,

                        borderRadius: 3,

                        display: "flex",

                        alignItems: "center",

                        justifyContent:
                          "center",

                        background:
                          "linear-gradient(135deg, #2563EB, #7C3AED)",

                        color: "#FFFFFF",

                        mb: 2.5,

                        boxShadow:
                          "0 12px 30px rgba(37,99,235,0.22)",
                      }}
                    >
                      {item.icon}
                    </Box>

                    {/* Card title */}

                    <Typography
                      variant="h6"
                      sx={{
                        color:
                          "text.primary",

                        fontWeight: 800,

                        mb: 1.5,
                      }}
                    >
                      {item.title}
                    </Typography>

                    {/* Description */}

                    <Typography
                      sx={{
                        color:
                          "text.secondary",

                        lineHeight: 1.8,
                      }}
                    >
                      {item.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export default IndustriesSection;