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

import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import ShowChartOutlinedIcon from "@mui/icons-material/ShowChartOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import CloudOutlinedIcon from "@mui/icons-material/CloudOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import AutorenewOutlinedIcon from "@mui/icons-material/AutorenewOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";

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

const HERO_PARTICLES = [
  { left: "14%", top: "24%", size: 4, color: "#38BDF8", dur: 7.4, delay: 0 },
  { left: "28%", top: "74%", size: 3, color: "#A78BFA", dur: 8.6, delay: -2.2 },
  { left: "44%", top: "28%", size: 4, color: "#22D3EE", dur: 9, delay: -4 },
  { left: "56%", top: "78%", size: 3, color: "#60A5FA", dur: 7.1, delay: -1.3 },
  { left: "68%", top: "18%", size: 4, color: "#C084FC", dur: 8.2, delay: -3.5 },
  { left: "82%", top: "72%", size: 3, color: "#38BDF8", dur: 7.8, delay: -4.8 },
  { left: "92%", top: "30%", size: 4, color: "#22D3EE", dur: 9.2, delay: -2.6 },
  { left: "36%", top: "52%", size: 3, color: "#67E8F9", dur: 8.4, delay: -1.7 },
];

function ServicesHero() {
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
        minHeight: { xs: 470, sm: 530, md: 590, lg: 640 },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "#030916",
        pt: { xs: 10, md: 8 },
        pb: { xs: 8, md: 8 },
        "@keyframes servicesHeroZoom": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.045)" },
        },
        "@keyframes servicesHeroParticle": {
          "0%, 100%": {
            transform: "translate3d(0, 0, 0)",
            opacity: 0.35,
          },
          "50%": {
            transform: "translate3d(7px, -18px, 0)",
            opacity: 0.92,
          },
        },
      }}
    >
      {/* Full-bleed parallax + gentle cinematic zoom background */}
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
          src={`${import.meta.env.BASE_URL}images/services-hero-panorama.jpg`}
          alt=""
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: { xs: "72% center", md: "right center" },
            display: "block",
            transformOrigin: "right center",
            animation: "servicesHeroZoom 18s ease-in-out infinite",
            willChange: "transform",
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
              transform: "scale(1)",
            },
          }}
        />
      </Box>

      {/* Dark left-half fade hiding shadows under text while keeping the entire right showcase bright & clear */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background: {
            xs: "linear-gradient(180deg, rgba(2,7,18,0.82) 0%, rgba(2,7,18,0.68) 55%, rgba(2,7,18,0.88) 100%)",
            md: "linear-gradient(90deg, rgba(2,7,18,0.92) 0%, rgba(2,7,18,0.80) 30%, rgba(2,7,18,0.34) 48%, rgba(2,7,18,0.06) 62%, transparent 100%)",
          },
        }}
      />

      {/* Subtle floating data particles */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
        }}
      >
        {HERO_PARTICLES.map((p) => (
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
              animation: `servicesHeroParticle ${p.dur}s ease-in-out ${p.delay}s infinite`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          />
        ))}
      </Box>

      {/* Full left-aligned stationary content */}
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial="hidden"
          animate="visible"
          sx={{
            maxWidth: { xs: "100%", md: 680, lg: "760px" },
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
            OUR SERVICES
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
              mb: 2.5,
              textShadow: "0 6px 26px rgba(2,6,23,0.65)",
            }}
          >
            <Box
              component={motion.span}
              variants={heroReveal}
              custom={0.22}
              sx={{ display: "block" }}
            >
              Innovative Services for an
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
              Evolving Business World.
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
              lineHeight: 1.78,
              maxWidth: 560,
              textShadow: "0 4px 16px rgba(2,6,23,0.55)",
            }}
          >
            From AI development and intelligent automation to data analytics,
            cloud integration and modern software engineering, LogicoreOne
            delivers innovative technology solutions tailored to evolving business
            needs, driving efficiency, growth and digital transformation.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

/* =========================================
   SERVICES DATA
========================================= */

const services = [
  {
    title: "AI Application Development",
    description:
      "We build customized AI-powered applications, intelligent assistants and digital solutions that simplify complex tasks and enhance productivity.",
    icon: PsychologyOutlinedIcon,
    color: "#A78BFA",
    borderGradient: "linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)",
    lightBorder: "#DDD6FE",
    glow: "rgba(139,92,246,0.34)",
  },
  {
    title: "Data Analytics & Engineering",
    description:
      "We collect, process and transform complex data into meaningful insights, helping organizations improve performance and make informed decisions.",
    icon: StorageOutlinedIcon,
    color: "#38BDF8",
    borderGradient: "linear-gradient(135deg, #38BDF8 0%, #0284C7 100%)",
    lightBorder: "#BAE6FD",
    glow: "rgba(14,165,233,0.34)",
  },
  {
    title: "Power BI & Business Intelligence",
    description:
      "We develop interactive dashboards, automated reports and data visualizations that help businesses understand performance and identify opportunities.",
    icon: ShowChartOutlinedIcon,
    color: "#FBBF24",
    borderGradient: "linear-gradient(135deg, #FBBF24 0%, #D97706 100%)",
    lightBorder: "#FDE68A",
    glow: "rgba(245,158,11,0.32)",
  },
  {
    title: "AI & Business Automation",
    description:
      "We automate repetitive tasks and complex business workflows using intelligent AI systems to improve efficiency and reduce manual effort.",
    icon: AccountTreeOutlinedIcon,
    color: "#34D399",
    borderGradient: "linear-gradient(135deg, #34D399 0%, #059669 100%)",
    lightBorder: "#A7F3D0",
    glow: "rgba(16,185,129,0.32)",
  },
  {
    title: "Software & Web Development",
    description:
      "We design and develop secure, scalable and user-friendly software applications and modern websites tailored to your requirements.",
    icon: CodeOutlinedIcon,
    color: "#60A5FA",
    borderGradient: "linear-gradient(135deg, #60A5FA 0%, #2563EB 100%)",
    lightBorder: "#BFDBFE",
    glow: "rgba(59,130,246,0.34)",
  },
  {
    title: "API & System Integration",
    description:
      "We connect applications, databases, AI services and enterprise systems to enable seamless communication and efficient data exchange.",
    icon: HubOutlinedIcon,
    color: "#F472B6",
    borderGradient: "linear-gradient(135deg, #F472B6 0%, #DB2777 100%)",
    lightBorder: "#FBCFE8",
    glow: "rgba(236,72,153,0.32)",
  },
  {
    title: "Cloud & AI Integration",
    description:
      "We integrate AI applications with modern cloud platforms to deliver scalable, reliable and connected technology solutions.",
    icon: CloudOutlinedIcon,
    color: "#22D3EE",
    borderGradient: "linear-gradient(135deg, #22D3EE 0%, #0891B2 100%)",
    lightBorder: "#A5F3FC",
    glow: "rgba(6,182,212,0.34)",
  },
  {
    title: "AI Consulting & Strategy",
    description:
      "We help organizations identify AI opportunities, select suitable technologies and develop effective strategies for successful AI implementation.",
    icon: LightbulbOutlinedIcon,
    color: "#FB923C",
    borderGradient: "linear-gradient(135deg, #FB923C 0%, #EA580C 100%)",
    lightBorder: "#FED7AA",
    glow: "rgba(249,115,22,0.32)",
  },
  {
    title: "Digital Transformation",
    description:
      "We help organizations modernize existing systems, improve business processes and embrace intelligent digital technologies for future growth.",
    icon: AutorenewOutlinedIcon,
    color: "#818CF8",
    borderGradient: "linear-gradient(135deg, #818CF8 0%, #4F46E5 100%)",
    lightBorder: "#C7D2FE",
    glow: "rgba(99,102,241,0.34)",
  },
];

const engagementModels = [
  {
    title: "Project-Based Development",
    description:
      "End-to-end development of customized AI applications, automation solutions and digital platforms.",
    image: `${import.meta.env.BASE_URL}images/engagement-project-based.jpg`,
    imageAlt:
      "Team reviewing an AI architecture diagram in a modern glass boardroom",
    icon: RocketLaunchOutlinedIcon,
    color: "#38BDF8",
    borderGradient: "linear-gradient(135deg, #38BDF8 0%, #2563EB 100%)",
    lightBodyBg: "linear-gradient(180deg, #EBF4FF 0%, #DCEBFF 100%)",
    darkBodyBg: "linear-gradient(180deg, #0D2242 0%, #091830 100%)",
    glow: "rgba(37,99,235,0.28)",
  },
  {
    title: "Dedicated Technology Support",
    description:
      "Collaborative engineering support aligned with ongoing technology and business requirements.",
    image: `${import.meta.env.BASE_URL}images/engagement-dedicated-support.jpg`,
    imageAlt:
      "Engineers collaborating around dual-monitor AI and analytics workstations",
    icon: GroupsOutlinedIcon,
    color: "#A78BFA",
    borderGradient: "linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)",
    lightBodyBg: "linear-gradient(180deg, #F3ECFF 0%, #E8DCFF 100%)",
    darkBodyBg: "linear-gradient(180deg, #211442 0%, #160D2E 100%)",
    glow: "rgba(124,58,237,0.28)",
  },
  {
    title: "Continuous Enhancement",
    description:
      "Ongoing maintenance, optimization and enhancement of existing AI and software solutions.",
    image: `${import.meta.env.BASE_URL}images/engagement-continuous-enhancement.jpg`,
    imageAlt:
      "Dark high-contrast live system monitoring and performance analytics dashboards",
    icon: TrendingUpOutlinedIcon,
    color: "#2DD4BF",
    borderGradient: "linear-gradient(135deg, #2DD4BF 0%, #059669 100%)",
    lightBodyBg: "linear-gradient(180deg, #E6F8F3 0%, #D4F2EA 100%)",
    darkBodyBg: "linear-gradient(180deg, #092B29 0%, #061D1E 100%)",
    glow: "rgba(20,184,166,0.28)",
  },
];

function EngagementModelsSection() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        py: { xs: 8, md: 11 },
        background:
          "radial-gradient(ellipse 60% 55% at 12% 18%, rgba(96,165,250,0.22), transparent 62%), radial-gradient(ellipse 55% 50% at 88% 82%, rgba(167,139,250,0.24), transparent 62%), radial-gradient(ellipse 45% 40% at 50% 50%, rgba(56,189,248,0.12), transparent 68%), linear-gradient(135deg, #1E1B4B 0%, #2B2A6B 52%, #173467 100%)",
        borderTop: "1px solid rgba(165,180,252,0.24)",
        borderBottom: "1px solid rgba(165,180,252,0.24)",
      }}
    >
      {/* Subtle geometric dot matrix texture */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          opacity: 0.28,
          backgroundImage:
            "radial-gradient(rgba(199,210,254,0.34) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <Container
        maxWidth="xl"
        sx={{ position: "relative", zIndex: 2, px: { xs: 2.5, sm: 3.5, md: 4.5 } }}
      >
        {/* Heading & Description */}
        <Box
          component={motion.div}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          sx={{
            textAlign: "center",
            maxWidth: 820,
            mx: "auto",
            mb: { xs: 5, md: 6.5 },
          }}
        >
          <Typography
            component={motion.p}
            variants={heroReveal}
            custom={0}
            sx={{
              color: "#7DD3FC",
              textTransform: "uppercase",
              letterSpacing: "0.15em",
              fontWeight: 800,
              fontSize: { xs: "0.78rem", md: "0.86rem" },
              mb: 1.4,
            }}
          >
            Flexible Service Engagement Models
          </Typography>

          <Typography
            component="h2"
            sx={{
              color: "#FFFFFF",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.12,
              fontSize: { xs: "2.3rem", sm: "2.95rem", md: "3.6rem" },
              mb: 2.2,
            }}
          >
            <Box
              component={motion.span}
              variants={heroReveal}
              custom={0.14}
              sx={{ display: "block" }}
            >
              Technology Partnerships
            </Box>
            <Box
              component={motion.span}
              variants={heroReveal}
              custom={0.28}
              sx={{
                display: "block",
                background:
                  "linear-gradient(90deg, #93C5FD 0%, #C4B5FD 52%, #67E8F9 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Built Around Your Needs
            </Box>
          </Typography>

          <Typography
            component={motion.p}
            variants={heroReveal}
            custom={0.42}
            sx={{
              color: "#E0E7FF",
              fontSize: { xs: "0.98rem", md: "1.08rem" },
              lineHeight: 1.75,
              maxWidth: 740,
              mx: "auto",
            }}
          >
            Every business has unique technology requirements. LogicoreOne
            offers flexible engagement approaches designed to support
            organizations at different stages of their digital and AI
            transformation.
          </Typography>
        </Box>

        {/* Three Premium Image-Based Cards */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)",
            },
            gap: { xs: 3, md: 3.5 },
          }}
        >
          {engagementModels.map((model, index) => {
            const Icon = model.icon;

            return (
              <Box
                key={model.title}
                component={motion.div}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: HERO_EASE,
                }}
                sx={{
                  height: "100%",
                  p: "1.5px",
                  borderRadius: "22px",
                  background: model.borderGradient,
                  boxShadow: (theme) =>
                    theme.palette.mode === "dark"
                      ? "0 18px 42px rgba(2,6,23,0.4)"
                      : "0 14px 34px rgba(15,23,42,0.10)",
                  transition: "transform 0.35s ease, box-shadow 0.35s ease",
                  "&:hover": {
                    transform: "translateY(-7px)",
                    boxShadow: `0 24px 54px ${model.glow}`,
                  },
                  "&:hover .engagement-img": {
                    transform: "scale(1.07)",
                  },
                  "&:hover .engagement-icon": {
                    transform: "translateY(-2px) scale(1.08)",
                  },
                }}
              >
                <Card
                  elevation={0}
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                    borderRadius: "20.5px",
                    backgroundColor: (theme) =>
                      theme.palette.mode === "dark" ? "#0B162C" : "#FFFFFF",
                    border: "none",
                    boxShadow: "none",
                  }}
                >
                  {/* Top Photo */}
                  <Box
                    sx={{
                      position: "relative",
                      width: "100%",
                      aspectRatio: "16 / 9.4",
                      overflow: "hidden",
                      backgroundColor: "#061124",
                    }}
                  >
                    <Box
                      component="img"
                      className="engagement-img"
                      src={model.image}
                      alt={model.imageAlt}
                      loading="lazy"
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "center",
                        display: "block",
                        transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    />
                    <Box
                      aria-hidden="true"
                      sx={{
                        position: "absolute",
                        inset: 0,
                        pointerEvents: "none",
                        background:
                          "linear-gradient(180deg, transparent 62%, rgba(2,6,23,0.42) 100%)",
                      }}
                    />
                  </Box>

                  {/* Compact Card Text Area (image height unchanged) */}
                  <CardContent
                    sx={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      background: (theme) =>
                        theme.palette.mode === "dark"
                          ? model.darkBodyBg
                          : model.lightBodyBg,
                      px: { xs: 2.5, md: 2.8 },
                      py: { xs: 1.9, md: 2.1 },
                      "&:last-child": { pb: { xs: 1.9, md: 2.1 } },
                    }}
                  >
                    <Box
                      className="engagement-icon"
                      sx={{
                        width: 38,
                        height: 38,
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#FFFFFF",
                        background: model.borderGradient,
                        boxShadow: `0 8px 18px ${model.glow}`,
                        mb: 1.1,
                        transition: "transform 0.3s ease",
                      }}
                    >
                      <Icon sx={{ fontSize: 20 }} />
                    </Box>

                    <Typography
                      component="h3"
                      sx={{
                        color: "text.primary",
                        fontWeight: 800,
                        fontSize: { xs: "1.06rem", md: "1.12rem" },
                        letterSpacing: "-0.02em",
                        mb: 0.6,
                      }}
                    >
                      {model.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "text.secondary",
                        lineHeight: 1.5,
                        fontSize: { xs: "0.87rem", md: "0.9rem" },
                      }}
                    >
                      {model.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Box>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
}

const CTA_PARTICLES = [
  { left: "12%", top: "22%", size: 4, color: "#38BDF8", dur: 7.4, delay: 0 },
  { left: "26%", top: "76%", size: 3, color: "#A78BFA", dur: 8.6, delay: -2.2 },
  { left: "40%", top: "18%", size: 4, color: "#22D3EE", dur: 9.1, delay: -4 },
  { left: "58%", top: "82%", size: 3, color: "#60A5FA", dur: 7.2, delay: -1.4 },
  { left: "72%", top: "20%", size: 4, color: "#C084FC", dur: 8.4, delay: -3.1 },
  { left: "86%", top: "70%", size: 4, color: "#38BDF8", dur: 7.9, delay: -4.8 },
  { left: "18%", top: "50%", size: 3, color: "#67E8F9", dur: 8.2, delay: -3.6 },
  { left: "82%", top: "48%", size: 4, color: "#A78BFA", dur: 8.8, delay: -1.1 },
];

function ServicesCTASection() {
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
        overflow: "hidden",
        minHeight: { xs: 470, sm: 520, md: 570 },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        py: { xs: 9, md: 12 },
        backgroundColor: "#020816",
        borderTop: "1px solid rgba(56,189,248,0.20)",
        "@keyframes servicesCtaZoom": {
          "0%, 100%": { transform: "scale(1.03)" },
          "50%": { transform: "scale(1.09)" },
        },
        "@keyframes servicesCtaParticle": {
          "0%, 100%": {
            transform: "translate3d(0, 0, 0)",
            opacity: 0.35,
          },
          "50%": {
            transform: "translate3d(7px, -18px, 0)",
            opacity: 0.92,
          },
        },
      }}
    >
      {/* Background image with parallax + smooth cinematic zoom */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: "-1%",
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "transform",
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <Box
          component="img"
          src={`${import.meta.env.BASE_URL}images/services-cta-bg.jpg`}
          alt=""
          loading="lazy"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
            animation: "servicesCtaZoom 20s ease-in-out infinite",
            willChange: "transform",
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
              transform: "scale(1.03)",
            },
          }}
        />
      </Box>

      {/* Light perimeter vignette keeping the full interconnected ecosystem vivid */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 75% 72% at 50% 50%, rgba(2,8,22,0.44) 0%, rgba(2,8,22,0.28) 58%, rgba(2,8,22,0.72) 100%), linear-gradient(180deg, rgba(2,8,22,0.62) 0%, transparent 22%, transparent 78%, rgba(2,8,22,0.78) 100%)",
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
              animation: `servicesCtaParticle ${p.dur}s ease-in-out ${p.delay}s infinite`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          />
        ))}
      </Box>

      {/* Center-aligned content inside a subtle translucent dark glass panel */}
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          sx={{
            textAlign: "center",
            maxWidth: 980,
            mx: "auto",
            px: { xs: 3, sm: 5, md: 6 },
            py: { xs: 5, sm: 6, md: 6.5 },
            borderRadius: "24px",
            background:
              "linear-gradient(180deg, rgba(3,10,26,0.64) 0%, rgba(4,12,30,0.70) 100%)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            border: "1px solid rgba(56,189,248,0.22)",
            boxShadow: "0 24px 64px rgba(2,6,23,0.48)",
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: "#FFFFFF",
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: "-0.025em",
              fontSize: { xs: "1.52rem", sm: "2.15rem", md: "2.75rem" },
              mb: 2.5,
              textShadow: "0 4px 24px rgba(2,6,23,0.78)",
            }}
          >
            <Box
              component={motion.span}
              variants={heroReveal}
              custom={0}
              sx={{
                display: "block",
                whiteSpace: { md: "nowrap" },
                fontWeight: 700,
                fontSize: { xs: "1.3rem", sm: "1.8rem", md: "2.3rem" },
                mb: 0.4,
              }}
            >
              Have a Technology Requirement?
            </Box>
            <Box
              component={motion.span}
              variants={heroReveal}
              custom={0.22}
              sx={{
                display: "block",
                whiteSpace: { md: "nowrap" },
                background:
                  "linear-gradient(90deg, #60A5FA 0%, #A78BFA 52%, #22D3EE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 4px 20px rgba(2,6,23,0.7))",
              }}
            >
              Let&apos;s Build the Right Solution.
            </Box>
          </Typography>

          <Typography
            component={motion.p}
            variants={heroReveal}
            custom={0.44}
            sx={{
              color: "#E2E8F0",
              fontSize: { xs: "0.98rem", sm: "1.06rem", md: "1.12rem" },
              lineHeight: 1.78,
              maxWidth: 660,
              mx: "auto",
              mb: 4,
              textShadow: "0 2px 16px rgba(2,6,23,0.8)",
            }}
          >
            Share your project ideas, technology requirements and business
            challenges with LogicoreOne. We&apos;ll work with you to identify
            the right solution for your needs.
          </Typography>

          <Box component={motion.div} variants={heroReveal} custom={0.66}>
            <Button
              component={RouterLink}
              to="/contact?source=services&inquiry=technology-services#contact-form"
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
                border: "1px solid rgba(255,255,255,0.24)",
                boxShadow:
                  "0 12px 34px rgba(37,99,235,0.42), 0 0 26px rgba(124,58,237,0.34)",
                transition:
                  "transform 0.3s ease, box-shadow 0.3s ease, filter 0.3s ease",
                "&:hover": {
                  transform: "translateY(-3px)",
                  filter: "brightness(1.08)",
                  boxShadow:
                    "0 16px 44px rgba(56,189,248,0.5), 0 0 36px rgba(124,58,237,0.52)",
                },
              }}
            >
              Discuss Your Requirements
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

/* =========================================
   SERVICES PAGE
========================================= */

function ServicesPage() {
  return (
    <>
      <SeoHead
        title="Services"
        description="LogicoreOne offers AI Application Development, Data Analytics, Power BI & Business Intelligence, AI Automation, Web Apps, APIs, and Cloud & AI Integration."
        path="/services"
      />
      {/* =========================================
          SERVICES HERO
      ========================================== */}

      <ServicesHero />

      {/* =========================================
          TECHNOLOGY SERVICES SECTION
      ========================================== */}

      <Box
        component="section"
        sx={{
          position: "relative",
          overflow: "hidden",
          py: { xs: 8, md: 11 },
          backgroundColor: "#020D1A",
          borderTop: "1px solid rgba(45,212,191,0.18)",
          "@keyframes servicesSectionZoom": {
            "0%, 100%": { transform: "scale(1)" },
            "50%": { transform: "scale(1.06)" },
          },
        }}
      >
        {/* Continuous dark navy & teal neural constellation background with gentle breathing zoom */}
        <Box
          component="img"
          src={`${import.meta.env.BASE_URL}images/services-neural-bg.jpg`}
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
            pointerEvents: "none",
            zIndex: 0,
            animation: "servicesSectionZoom 22s ease-in-out infinite",
            willChange: "transform",
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
              transform: "scale(1)",
            },
          }}
        />

        {/* Light translucent navy-teal fade keeping the neural constellation crisp & visible */}
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            pointerEvents: "none",
            background:
              "linear-gradient(180deg, rgba(2,10,24,0.42) 0%, rgba(2,14,28,0.22) 50%, rgba(2,10,24,0.52) 100%)",
          }}
        />

        {/* Subtle ambient teal glows */}
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            width: { xs: 360, md: 760 },
            height: { xs: 360, md: 760 },
            top: "4%",
            left: "50%",
            transform: "translateX(-50%)",
            borderRadius: "50%",
            background: "rgba(20,184,166,0.12)",
            filter: "blur(140px)",
            zIndex: 1,
            pointerEvents: "none",
          }}
        />

        <Container
          maxWidth={false}
          sx={{
            position: "relative",
            zIndex: 2,
            px: { xs: 2, sm: 3, md: 3.5 },
          }}
        >
          {/* Sequential Heading & Description */}
          <Box
            component={motion.div}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            sx={{
              textAlign: "center",
              maxWidth: 820,
              mx: "auto",
              mb: { xs: 5, md: 7 },
            }}
          >
            <Typography
              component={motion.p}
              variants={heroReveal}
              custom={0}
              sx={{
                color: "#2DD4BF",
                textTransform: "uppercase",
                letterSpacing: "0.15em",
                fontWeight: 800,
                fontSize: { xs: "0.78rem", md: "0.86rem" },
                mb: 1.5,
              }}
            >
              WHAT WE DELIVER
            </Typography>

            <Typography
              component="h2"
              sx={{
                color: "#FFFFFF",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                fontSize: { xs: "2.4rem", sm: "3rem", md: "3.75rem" },
                mb: 2.2,
              }}
            >
              <Box
                component={motion.span}
                variants={heroReveal}
                custom={0.14}
                sx={{ display: "block" }}
              >
                Intelligent Technology Services
              </Box>
              <Box
                component={motion.span}
                variants={heroReveal}
                custom={0.28}
                sx={{
                  display: "block",
                  background:
                    "linear-gradient(90deg, #2DD4BF 0%, #38BDF8 52%, #818CF8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Built for Transformation.
              </Box>
            </Typography>

            <Typography
              component={motion.p}
              variants={heroReveal}
              custom={0.42}
              sx={{
                color: "#CBD5E1",
                fontSize: { xs: "0.98rem", md: "1.08rem" },
                lineHeight: 1.75,
                maxWidth: 720,
                mx: "auto",
              }}
            >
              We combine artificial intelligence, data, automation and modern
              engineering to deliver innovative, reliable and scalable
              technology solutions.
            </Typography>
          </Box>

          {/* 3x3 Glassmorphism Service Cards */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              gap: { xs: 2.5, md: 3 },
            }}
          >
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <Box
                  key={service.title}
                  component={motion.div}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                    ease: HERO_EASE,
                  }}
                  sx={{
                    height: "100%",
                  }}
                >
                  <Card
                    elevation={0}
                    sx={{
                      height: "100%",
                      minHeight: { xs: "auto", md: 300, lg: 315 },
                      display: "flex",
                      flexDirection: "column",
                      borderRadius: "28px",
                      background: "rgba(6,22,34,0.82)",
                      backdropFilter: "blur(16px)",
                      WebkitBackdropFilter: "blur(16px)",
                      border: `1.5px solid ${service.lightBorder}`,
                      boxShadow: "0 18px 42px rgba(2,6,23,0.36)",
                      transition:
                        "transform 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: `0 24px 56px ${service.glow}`,
                      },
                      "&:hover .service-symbol": {
                        transform: "translateY(-3px) scale(1.07)",
                      },
                    }}
                  >
                    <CardContent
                      sx={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-start",
                        p: { xs: 3.2, sm: 3.8, md: 4.2 },
                        "&:last-child": { pb: { xs: 3.2, sm: 3.8, md: 4.2 } },
                      }}
                    >
                      <Box
                        className="service-symbol"
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#FFFFFF",
                          background: service.borderGradient,
                          boxShadow: `0 12px 28px ${service.glow}`,
                          mb: 3.2,
                          transition: "transform 0.3s ease",
                        }}
                      >
                        <Icon sx={{ fontSize: 30 }} />
                      </Box>

                      <Typography
                        component="h3"
                        sx={{
                          color: "#FFFFFF",
                          fontWeight: 800,
                          fontSize: { xs: "1.2rem", md: "1.34rem" },
                          letterSpacing: "-0.02em",
                          lineHeight: 1.24,
                          mb: 1.8,
                        }}
                      >
                        {service.title}
                      </Typography>

                      <Typography
                        sx={{
                          color: "#CBD5E1",
                          lineHeight: 1.78,
                          fontSize: { xs: "0.95rem", md: "1rem" },
                        }}
                      >
                        {service.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>

      <EngagementModelsSection />

      <ServicesCTASection />
    </>
  );
}

export default ServicesPage;