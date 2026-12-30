import { useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link as RouterLink } from "react-router-dom";

import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import TranslateOutlinedIcon from "@mui/icons-material/TranslateOutlined";
import SettingsSuggestOutlinedIcon from "@mui/icons-material/SettingsSuggestOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";

import { motion } from "framer-motion";

import SeoHead from "../../components/common/SeoHead";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const heroReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      delay,
      ease: HERO_EASE,
    },
  }),
};

function AICapabilitiesHero() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -16, y: ny * -10 });
  };

  const handlePointerLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <Box
      component="section"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      sx={{
        position: "relative",
        minHeight: { xs: 440, sm: 490, md: 520, lg: 560 },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        background:
          "linear-gradient(180deg, #000C26 0%, #000C26 55%, #000924 100%)",
        pt: { xs: 10, md: 8 },
        pb: { xs: 8, md: 8 },
        "@keyframes aiHeroZoom": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.03)" },
        },
      }}
    >
      {/* Parallax + gentle breathing zoom background image fitted cleanly without clipping */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "transform",
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <Box
          component="img"
          src={`${import.meta.env.BASE_URL}images/ai-capabilities-hero.jpg`}
          alt=""
          sx={{
            width: "100%",
            height: "100%",
            objectFit: { xs: "cover", md: "contain" },
            objectPosition: { xs: "72% center", md: "right center" },
            display: "block",
            transformOrigin: "right center",
            animation: "aiHeroZoom 18s ease-in-out infinite",
            willChange: "transform",
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
              transform: "scale(1)",
            },
          }}
        />
      </Box>

      {/* Soft left readability overlay keeping the entire right visualization bright & uncropped */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background: {
            xs: "linear-gradient(180deg, rgba(0,12,38,0.84) 0%, rgba(0,12,38,0.70) 55%, rgba(0,9,36,0.90) 100%)",
            md: "linear-gradient(90deg, rgba(0,12,38,0.96) 0%, rgba(0,12,38,0.82) 32%, rgba(0,12,38,0.18) 52%, transparent 66%)",
          },
        }}
      />

      {/* Full left-aligned content matching About Us hero */}
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial="hidden"
          animate="visible"
          sx={{
            maxWidth: { xs: "100%", md: 680, lg: 760 },
            py: { xs: 4, md: 6 },
          }}
        >
          {/* Overline */}
          <Typography
            component={motion.p}
            variants={heroReveal}
            custom={0.05}
            sx={{
              color: "#38BDF8",
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              fontWeight: 800,
              fontSize: { xs: "0.78rem", md: "0.85rem" },
              mb: 1.8,
            }}
          >
            OUR AI CAPABILITIES
          </Typography>

          {/* Heading */}
          <Typography
            component="h1"
            sx={{
              color: "#FFFFFF",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              fontSize: { xs: "2rem", sm: "3.05rem", md: "3.5rem", lg: "4rem" },
              overflowWrap: "break-word",
              mb: 2.4,
              textShadow: "0 6px 26px rgba(2,6,23,0.65)",
            }}
          >
            <Box
              component={motion.span}
              variants={heroReveal}
              custom={0.22}
              sx={{ display: "block" }}
            >
              Transforming AI Capabilities
            </Box>
            <Box
              component={motion.span}
              variants={heroReveal}
              custom={0.4}
              sx={{
                display: "block",
                background:
                  "linear-gradient(90deg, #60A5FA 0%, #A78BFA 52%, #22D3EE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 6px 22px rgba(37,99,235,0.28))",
              }}
            >
              Into Intelligent Solutions.
            </Box>
          </Typography>

          {/* Description */}
          <Typography
            component={motion.p}
            variants={heroReveal}
            custom={0.58}
            sx={{
              color: "#CBD5E1",
              fontSize: { xs: "0.98rem", md: "1.06rem" },
              lineHeight: 1.75,
              maxWidth: 500,
              textShadow: "0 4px 16px rgba(2,6,23,0.55)",
            }}
          >
            From generative AI and autonomous agents to machine learning and
            intelligent automation, we harness advanced AI technologies to solve
            complex challenges, empower businesses and unlock new possibilities.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

const CTA_PARTICLES = [
  { left: "10%", top: "28%", size: 4, color: "#38BDF8", dur: 7.5, delay: 0 },
  { left: "22%", top: "72%", size: 3, color: "#A78BFA", dur: 8.8, delay: -2.1 },
  { left: "35%", top: "22%", size: 5, color: "#22D3EE", dur: 9.2, delay: -4 },
  { left: "48%", top: "82%", size: 3, color: "#60A5FA", dur: 7, delay: -1.4 },
  { left: "64%", top: "20%", size: 4, color: "#C084FC", dur: 8.4, delay: -3.2 },
  { left: "78%", top: "68%", size: 4, color: "#38BDF8", dur: 7.8, delay: -5 },
  { left: "89%", top: "30%", size: 3, color: "#22D3EE", dur: 9.5, delay: -2.5 },
  { left: "16%", top: "52%", size: 3, color: "#67E8F9", dur: 8.1, delay: -3.8 },
  { left: "84%", top: "52%", size: 5, color: "#A78BFA", dur: 8.6, delay: -1.2 },
];

const ctaReveal = {
  hidden: { opacity: 0, y: 28 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      delay,
      ease: HERO_EASE,
    },
  }),
};

function AICapabilitiesCTASection() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        minHeight: { xs: 460, sm: 500, md: 560 },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: { xs: 10, md: 13 },
        backgroundColor: "#020617",
        borderTop: "1px solid rgba(56,189,248,0.18)",
        "@keyframes aiCtaZoom": {
          "0%, 100%": { transform: "scale(1.04)" },
          "50%": { transform: "scale(1.1)" },
        },
        "@keyframes aiCtaParticle": {
          "0%, 100%": {
            transform: "translate3d(0, 0, 0)",
            opacity: 0.35,
          },
          "50%": {
            transform: "translate3d(6px, -18px, 0)",
            opacity: 0.95,
          },
        },
      }}
    >
      {/* Background image with smooth cinematic zoom */}
      <Box
        component="img"
        src={`${import.meta.env.BASE_URL}images/ai-capabilities-cta.jpg`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          animation: "aiCtaZoom 20s ease-in-out infinite",
          willChange: "transform",
          pointerEvents: "none",
          zIndex: 0,
          "@media (prefers-reduced-motion: reduce)": {
            animation: "none",
            transform: "scale(1.04)",
          },
        }}
      />

      {/* Dark navy overlay tuned for crisp text readability while keeping the glowing AI brain visible */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 68% 66% at 50% 50%, rgba(2,6,23,0.74) 0%, rgba(4,12,32,0.52) 55%, rgba(2,6,23,0.86) 100%), linear-gradient(180deg, rgba(2,6,23,0.88) 0%, rgba(2,6,23,0.22) 22%, rgba(2,6,23,0.26) 78%, rgba(2,6,23,0.92) 100%)",
        }}
      />

      {/* Subtle animated data particles */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        {CTA_PARTICLES.map((p) => (
          <Box
            key={`${p.left}-${p.top}`}
            sx={{
              position: "absolute",
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: p.color,
              boxShadow: `0 0 12px ${p.color}`,
              animation: `aiCtaParticle ${p.dur}s ease-in-out ${p.delay}s infinite`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          />
        ))}
      </Box>

      {/* Center-aligned sequential content */}
      <Container maxWidth="md" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          sx={{
            textAlign: "center",
            maxWidth: 780,
            mx: "auto",
            px: { xs: 1, sm: 2 },
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: "#FFFFFF",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              fontSize: { xs: "2.35rem", sm: "3.1rem", md: "3.85rem" },
              mb: 2.6,
              textShadow: "0 6px 32px rgba(2,6,23,0.92)",
            }}
          >
            <Box
              component={motion.span}
              variants={ctaReveal}
              custom={0}
              sx={{ display: "block" }}
            >
              Your Business Challenges.
            </Box>
            <Box
              component={motion.span}
              variants={ctaReveal}
              custom={0.22}
              sx={{
                display: "block",
                background:
                  "linear-gradient(90deg, #60A5FA 0%, #A78BFA 50%, #22D3EE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 6px 26px rgba(2,6,23,0.85))",
              }}
            >
              Our Intelligent Solutions.
            </Box>
          </Typography>

          <Typography
            component={motion.p}
            variants={ctaReveal}
            custom={0.44}
            sx={{
              color: "#E2E8F0",
              fontSize: { xs: "1rem", sm: "1.08rem", md: "1.14rem" },
              lineHeight: 1.78,
              maxWidth: 660,
              mx: "auto",
              mb: 4,
              textShadow: "0 4px 20px rgba(2,6,23,0.95)",
            }}
          >
            Partner with LogicoreOne to transform your business challenges into
            innovative AI solutions that enhance efficiency, accelerate growth
            and unlock new opportunities.
          </Typography>

          <Box component={motion.div} variants={ctaReveal} custom={0.66}>
            <Button
              component={RouterLink}
              to="/contact"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: { xs: 3.5, md: 4.5 },
                py: 1.65,
                borderRadius: "999px",
                fontWeight: 700,
                fontSize: { xs: "0.96rem", md: "1.02rem" },
                textTransform: "none",
                color: "#FFFFFF",
                background:
                  "linear-gradient(90deg, #2563EB 0%, #7C3AED 55%, #06B6D4 100%)",
                border: "1px solid rgba(255,255,255,0.22)",
                boxShadow:
                  "0 12px 34px rgba(37,99,235,0.42), 0 0 24px rgba(124,58,237,0.32)",
                transition:
                  "transform 0.3s ease, box-shadow 0.3s ease, filter 0.3s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  filter: "brightness(1.08)",
                  boxShadow:
                    "0 16px 44px rgba(56,189,248,0.48), 0 0 36px rgba(124,58,237,0.52)",
                },
              }}
            >
              Discuss Your AI Project
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

const capabilities = [
  {
    title: "Generative AI",
    description:
      "Develop intelligent AI applications that generate content, understand context, enhance creativity and accelerate business productivity.",
    icon: AutoAwesomeOutlinedIcon,
    gradient:
      "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
    glow: "rgba(124,58,237,0.28)",
  },

  {
    title: "AI Agents",
    description:
      "Build autonomous AI agents that reason, plan, use tools and execute complex business workflows with human oversight.",
    icon: SmartToyOutlinedIcon,
    gradient:
      "linear-gradient(135deg, #06B6D4 0%, #2563EB 100%)",
    glow: "rgba(6,182,212,0.28)",
  },

  {
    title: "Enterprise RAG",
    description:
      "Connect advanced AI models with enterprise knowledge to deliver accurate, context-aware and relevant information.",
    icon: HubOutlinedIcon,
    gradient:
      "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
    glow: "rgba(124,58,237,0.28)",
  },

  {
    title: "Machine Learning",
    description:
      "Develop intelligent learning systems that identify patterns, predict outcomes and support data-driven business decisions.",
    icon: PsychologyOutlinedIcon,
    gradient:
      "linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)",
    glow: "rgba(37,99,235,0.28)",
  },

  {
    title: "Natural Language Processing",
    description:
      "Build intelligent systems that understand, classify, analyze, and generate human language for modern business applications.",
    icon: TranslateOutlinedIcon,
    gradient:
      "linear-gradient(135deg, #8B5CF6 0%, #2563EB 100%)",
    glow: "rgba(139,92,246,0.28)",
  },

  {
    title: "AI Automation",
    description:
      "Transform repetitive and complex business processes into intelligent, connected and efficient automated workflows.",
    icon: SettingsSuggestOutlinedIcon,
    gradient:
      "linear-gradient(135deg, #0891B2 0%, #2563EB 100%)",
    glow: "rgba(8,145,178,0.28)",
  },

  {
    title: "Computer Vision",
    description:
      "Use AI-powered vision systems to analyze images, documents, objects, and visual information at scale.",
    icon: VisibilityOutlinedIcon,
    gradient:
      "linear-gradient(135deg, #4F46E5 0%, #8B5CF6 100%)",
    glow: "rgba(79,70,229,0.28)",
  },

  {
    title: "Predictive Analytics",
    description:
      "Transform historical and real-time data into forecasts, trends, risk insights, and smarter business decisions.",
    icon: InsightsOutlinedIcon,
    gradient:
      "linear-gradient(135deg, #0EA5E9 0%, #14B8A6 100%)",
    glow: "rgba(14,165,233,0.28)",
  },
];

function AISolutionsPage() {
  return (
    <>
      <SeoHead
        title="AI Solutions"
        description="Explore LogicoreOne's AI capabilities: Generative AI, AI Agents, RAG, Machine Learning, NLP, AI Automation, Computer Vision, and Predictive Analytics."
        path="/ai-solutions"
      />
      <AICapabilitiesHero />
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",

          background:
            "radial-gradient(ellipse 75% 55% at 50% 8%, rgba(37,99,235,0.22), transparent 60%), radial-gradient(ellipse 60% 45% at 15% 80%, rgba(124,58,237,0.18), transparent 60%), radial-gradient(ellipse 55% 45% at 88% 70%, rgba(6,182,212,0.14), transparent 60%), linear-gradient(180deg, #020617 0%, #07111F 50%, #020617 100%)",

          py: {
            xs: 8,
            md: 11,
          },
        }}
      >
          <Box
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 0,

            background:
              "linear-gradient(180deg, rgba(2,6,23,0.84) 0%, rgba(2,6,23,0.90) 50%, rgba(2,6,23,0.94) 100%)",
          }}
        />
        <Box
          sx={{
            position: "absolute",

            width: {
              xs: 400,
              md: 800,
            },

            height: {
              xs: 400,
              md: 800,
            },

            top: "10%",
            left: "50%",

            transform: "translateX(-50%)",

            borderRadius: "50%",

            background:
              "rgba(37,99,235,0.15)",

            filter: "blur(150px)",

            zIndex: 0,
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
              duration: 0.65,
            }}
            sx={{
              textAlign: "center",

              maxWidth: 850,

              mx: "auto",

              mb: {
                xs: 5,
                md: 7,
              },
            }}
          >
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

                mb: 1.5,
              }}
            >
              Artificial Intelligence
            </Typography>

            <Typography
              component="h2"
              sx={{
                color: "#FFFFFF",

                fontWeight: 800,

                letterSpacing: "-0.035em",

                lineHeight: 1.1,

                fontSize: {
                  xs: "2.55rem",
                  sm: "3.25rem",
                  md: "4.1rem",
                },

                mb: 2.5,
              }}
            >
              Our AI{" "}
              <Box
                component="span"
                sx={{
                  background:
                    "linear-gradient(90deg, #60A5FA, #8B5CF6, #22D3EE)",

                  WebkitBackgroundClip: "text",

                  WebkitTextFillColor:
                    "transparent",
                }}
              >
                Capabilities
              </Box>
            </Typography>

            <Typography
              sx={{
                color: "#CBD5E1",

                fontSize: {
                  xs: "1rem",
                  md: "1.1rem",
                },

                lineHeight: 1.8,

                maxWidth: 760,

                mx: "auto",
              }}
            >
              AI technologies designed to create intelligent
              applications, automated workflows and data-driven
              business solutions.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",

              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                lg: "repeat(4, 1fr)",
              },

              gap: {
                xs: 2.5,
                md: 3,
              },
            }}
          >
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;

              return (
                <Box
                  key={capability.title}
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
                    duration: 0.5,
                    delay: index * 0.06,
                  }}
                  sx={{
                    height: "100%",
                    p: "1.5px",
                    borderRadius: "18px",
                    background: capability.gradient,
                    boxShadow: "0 16px 40px rgba(0,0,0,0.28)",
                    transition:
                      "transform 0.3s ease, box-shadow 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: `0 25px 65px ${capability.glow}`,
                    },
                    "&:hover .capability-icon": {
                      transform: "translateY(-4px) scale(1.06)",
                    },
                  }}
                >
                  <Card
                    elevation={0}
                    sx={{
                      position: "relative",
                      height: "100%",
                      overflow: "hidden",
                      borderRadius: "16.5px",
                      background: "rgba(10,18,36,0.92)",
                      backdropFilter: "blur(18px)",
                      WebkitBackdropFilter: "blur(18px)",
                      border: "none",
                      boxShadow: "none",
                    }}
                  >
                    {/* Decorative glow */}

                    <Box
                      sx={{
                        position: "absolute",

                        width: 160,
                        height: 160,

                        top: -80,
                        right: -70,

                        borderRadius: "50%",

                        background:
                          capability.glow,

                        filter: "blur(55px)",

                        pointerEvents: "none",
                      }}
                    />

                    <CardContent
                      sx={{
                        position: "relative",

                        zIndex: 2,

                        p: {
                          xs: 3,
                          md: 3.5,
                        },

                        "&:last-child": {
                          pb: {
                            xs: 3,
                            md: 3.5,
                          },
                        },
                      }}
                    >
                    

                      <Box
                        className="capability-icon"
                        sx={{
                          width: 64,
                          height: 64,

                          display: "flex",

                          alignItems: "center",

                          justifyContent:
                            "center",

                          borderRadius: 3,

                          color: "#FFFFFF",

                          background:
                            capability.gradient,

                          boxShadow:
                            `0 15px 35px ${capability.glow}`,

                          border:
                            "1px solid rgba(255,255,255,0.16)",

                          mb: 3,

                          transition:
                            "transform 0.3s ease",
                        }}
                      >
                        <Icon
                          sx={{
                            fontSize: 32,
                          }}
                        />
                      </Box>

                      {/* Title */}

                      <Typography
                        variant="h5"
                        sx={{
                          color: "#FFFFFF",

                          fontWeight: 800,

                          fontSize: {
                            xs: "1.3rem",
                            md: "1.45rem",
                          },

                          mb: 1.8,
                        }}
                      >
                        {capability.title}
                      </Typography>


                      <Box
                        sx={{
                          width: 48,

                          height: 3,

                          borderRadius: 20,

                          background:
                            capability.gradient,

                          mb: 2,
                        }}
                      />

                      <Typography
                        sx={{
                          color: "#CBD5E1",

                          lineHeight: 1.8,

                          fontSize: {
                            xs: "0.95rem",
                            md: "1rem",
                          },
                        }}
                      >
                        {capability.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>

      <AICapabilitiesCTASection />
    </>
  );
}

export default AISolutionsPage;