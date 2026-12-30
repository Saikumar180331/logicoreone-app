import { useState } from "react";
import {
  Box,
  Container,
  Divider,
  Typography,
} from "@mui/material";

import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import TrackChangesOutlinedIcon from "@mui/icons-material/TrackChangesOutlined";

import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";
import RocketLaunchOutlinedIcon from "@mui/icons-material/RocketLaunchOutlined";
import AutorenewOutlinedIcon from "@mui/icons-material/AutorenewOutlined";

import { motion } from "framer-motion";

import SeoHead from "../../components/common/SeoHead";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const heroReveal = {
  hidden: { opacity: 0, y: 30 },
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

const DATA_PARTICLES = [
  { left: "12%", top: "24%", size: 4, color: "#38BDF8", dur: 7, delay: 0 },
  { left: "26%", top: "74%", size: 3, color: "#A78BFA", dur: 8.5, delay: -2 },
  { left: "42%", top: "32%", size: 5, color: "#22D3EE", dur: 9, delay: -4 },
  { left: "58%", top: "18%", size: 3, color: "#60A5FA", dur: 6.5, delay: -1 },
  { left: "68%", top: "68%", size: 4, color: "#38BDF8", dur: 8, delay: -3 },
  { left: "82%", top: "26%", size: 4, color: "#C084FC", dur: 7.5, delay: -5 },
  { left: "91%", top: "62%", size: 3, color: "#22D3EE", dur: 9.5, delay: -2.5 },
  { left: "34%", top: "54%", size: 3, color: "#60A5FA", dur: 7.2, delay: -4.2 },
  { left: "74%", top: "44%", size: 5, color: "#67E8F9", dur: 8.8, delay: -1.5 },
  { left: "49%", top: "82%", size: 3, color: "#A78BFA", dur: 6.8, delay: -3.2 },
];

function AboutHero() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -16, y: ny * -10 });
  };

  return (
    <Box
      component="section"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setParallax({ x: 0, y: 0 })}
      sx={{
        position: "relative",
        minHeight: { xs: 470, sm: 520, md: 580 },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "#020617",
        borderBottom: "1px solid rgba(56,189,248,0.18)",
      }}
    >
      {/* Background image with subtle breathing zoom & mouse parallax */}
      <Box
        component="img"
        src={`${import.meta.env.BASE_URL}images/about-hero-collab.jpg`}
        alt="Diverse team collaborating with an AI robot over glowing holographic interfaces"
        fetchPriority="high"
        decoding="async"
        sx={{
          position: "absolute",
          inset: "-3%",
          width: "106%",
          height: "106%",
          objectFit: "cover",
          objectPosition: { xs: "72% 30%", md: "right center" },
          zIndex: 0,
          willChange: "transform",
          transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
          transition: "transform 0.35s ease-out",
          "@keyframes lco-about-hero-zoom": {
            "0%, 100%": { scale: "1.0" },
            "50%": { scale: "1.06" },
          },
          animation: "lco-about-hero-zoom 16s ease-in-out infinite",
          "@media (prefers-reduced-motion: reduce)": {
            animation: "none",
            transform: "none",
          },
        }}
      />

      {/* Left-weighted dark gradient overlay for strong readability while preserving the team & robot */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "linear-gradient(90deg, rgba(2,6,23,0.72) 0%, rgba(2,6,23,0.44) 30%, rgba(2,6,23,0.08) 54%, rgba(2,6,23,0.0) 100%), linear-gradient(180deg, rgba(2,6,23,0.16) 0%, rgba(2,6,23,0.0) 55%, rgba(2,6,23,0.42) 100%)",
        }}
      />

      {/* Subtle violet/cyan atmospheric accent */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "radial-gradient(520px circle at 22% 24%, rgba(37,99,235,0.22), transparent 65%), radial-gradient(460px circle at 82% 70%, rgba(124,58,237,0.18), transparent 65%)",
        }}
      />

      {/* Lightweight intelligent floating data particles */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        {DATA_PARTICLES.map((p, idx) => (
          <Box
            key={idx}
            sx={{
              position: "absolute",
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 3.5}px ${p.color}`,
              opacity: 0.72,
              "@keyframes lco-about-particle": {
                "0%, 100%": { transform: "translate3d(0, 0, 0)", opacity: 0.35 },
                "50%": { transform: "translate3d(8px, -18px, 0)", opacity: 0.9 },
              },
              animation: `lco-about-particle ${p.dur}s ease-in-out ${p.delay}s infinite`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          />
        ))}
      </Box>

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
        <Box
          component={motion.div}
          initial="hidden"
          animate="visible"
          sx={{
            maxWidth: 720,
            py: { xs: 9, md: 12 },
          }}
        >
          {/* 1. Overline */}
          <Typography
            component={motion.p}
            variants={heroReveal}
            custom={0}
            sx={{
              color: "#38BDF8",
              fontSize: "0.85rem",
              textTransform: "uppercase",
              letterSpacing: "0.16em",
              fontWeight: 800,
              mb: 2,
            }}
          >
            ABOUT LOGICOREONE
          </Typography>

          {/* 2 & 3. Two-line sequential heading */}
          <Typography
            component="h1"
            sx={{
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.06,
              fontSize: {
                xs: "2.05rem",
                sm: "3.35rem",
                md: "4.35rem",
              },
              overflowWrap: "break-word",
              mb: 3,
            }}
          >
            <Box
              component={motion.span}
              variants={heroReveal}
              custom={0.2}
              sx={{
                display: "block",
                color: "#FFFFFF",
                textShadow: "0 6px 26px rgba(2,6,23,0.55)",
              }}
            >
              Driven by Innovation.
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
                filter: "drop-shadow(0 6px 22px rgba(37,99,235,0.25))",
              }}
            >
              Inspired by Intelligence.
            </Box>
          </Typography>

          {/* 4. Description */}
          <Typography
            component={motion.p}
            variants={heroReveal}
            custom={0.6}
            sx={{
              color: "#CBD5E1",
              fontSize: { xs: "1.02rem", md: "1.18rem" },
              lineHeight: 1.8,
              maxWidth: 620,
              textShadow: "0 4px 16px rgba(2,6,23,0.55)",
            }}
          >
            Building intelligent technologies that empower businesses and shape
            the future.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

function ShieldNeuralIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.5 4.5 5.8v5.8c0 5 3.3 9.4 7.5 10.6 4.2-1.2 7.5-5.6 7.5-10.6V5.8L12 2.5Z" />
      <circle cx="12" cy="11.5" r="1.4" />
      <circle cx="9" cy="9.2" r="0.9" />
      <circle cx="15" cy="9.2" r="0.9" />
      <circle cx="9" cy="13.8" r="0.9" />
      <circle cx="15" cy="13.8" r="0.9" />
      <path d="M10.9 10.6 9.7 9.7" />
      <path d="M13.1 10.6 14.3 9.7" />
      <path d="M10.9 12.4 9.7 13.3" />
      <path d="M13.1 12.4 14.3 13.3" />
      <path d="M12 12.9v2.9" />
    </svg>
  );
}

const values = [
  {
    title: "Purpose-Driven Innovation",
    description:
      "We explore emerging technologies with a clear purpose — solving meaningful challenges and creating real-world value.",
    icon: <LightbulbOutlinedIcon sx={{ fontSize: 34 }} />,
    lightBg: "#F3EBFF",
    darkBg: "#1E1436",
    lightBorder: "#8B5CF6",
    darkBorder: "#A78BFA",
    lightLayerBg: "#E6D8FF",
    darkLayerBg: "#2B1B4D",
    lightIcon: "#7C3AED",
    darkIcon: "#C4B5FD",
    hoverShadow: "rgba(124,58,237,0.24)",
  },
  {
    title: "Human-Centered Intelligence",
    description:
      "We believe artificial intelligence should amplify human capabilities, creativity and decision-making.",
    icon: <PsychologyOutlinedIcon sx={{ fontSize: 34 }} />,
    lightBg: "#EBF1FF",
    darkBg: "#111E3A",
    lightBorder: "#3B82F6",
    darkBorder: "#60A5FA",
    lightLayerBg: "#D7E4FF",
    darkLayerBg: "#172B54",
    lightIcon: "#2563EB",
    darkIcon: "#93C5FD",
    hoverShadow: "rgba(37,99,235,0.24)",
  },
  {
    title: "Commitment to Excellence",
    description:
      "We pursue quality, precision and reliability throughout every stage of technology development.",
    icon: <WorkspacePremiumOutlinedIcon sx={{ fontSize: 34 }} />,
    lightBg: "#E6F7FC",
    darkBg: "#0C2530",
    lightBorder: "#06B6D4",
    darkBorder: "#22D3EE",
    lightLayerBg: "#CCEFF8",
    darkLayerBg: "#103545",
    lightIcon: "#0891B2",
    darkIcon: "#67E8F9",
    hoverShadow: "rgba(8,145,178,0.24)",
  },
  {
    title: "Collaborative Growth",
    description:
      "We embrace diverse perspectives, shared knowledge and meaningful partnerships to achieve collective success.",
    icon: <GroupsOutlinedIcon sx={{ fontSize: 34 }} />,
    lightBg: "#FFF1E5",
    darkBg: "#2E1A0E",
    lightBorder: "#F97316",
    darkBorder: "#FB923C",
    lightLayerBg: "#FFE2C8",
    darkLayerBg: "#422513",
    lightIcon: "#EA580C",
    darkIcon: "#FDBA74",
    hoverShadow: "rgba(234,88,12,0.24)",
  },
  {
    title: "Responsible AI & Innovation",
    description:
      "We prioritize responsible AI development by integrating data security, privacy, transparency and human oversight into our solutions, building intelligent systems that businesses can trust.",
    icon: <ShieldNeuralIcon />,
    lightBg: "#E4F7F3",
    darkBg: "#0B2926",
    lightBorder: "#0D9488",
    darkBorder: "#2DD4BF",
    lightLayerBg: "#C6EFE7",
    darkLayerBg: "#0F3D38",
    lightIcon: "#059669",
    darkIcon: "#5EEAD4",
    hoverShadow: "rgba(13,148,136,0.26)",
  },
  {
    title: "Continuous Evolution",
    description:
      "We embrace continuous learning, adapt to technological advancements and prepare for future possibilities.",
    icon: <TrendingUpOutlinedIcon sx={{ fontSize: 34 }} />,
    lightBg: "#FCEAF2",
    darkBg: "#2E1325",
    lightBorder: "#EC4899",
    darkBorder: "#F472B6",
    lightLayerBg: "#F8D3E4",
    darkLayerBg: "#421B35",
    lightIcon: "#DB2777",
    darkIcon: "#F9A8D4",
    hoverShadow: "rgba(219,39,119,0.24)",
  },
];

const APPROACH_STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "Understand business challenges and opportunities.",
    accent: "#38BDF8",
    accentBg: "rgba(56,189,248,0.16)",
    borderGlow: "rgba(56,189,248,0.65)",
    tag: "INSIGHTS & GOALS",
    icon: <SearchOutlinedIcon sx={{ fontSize: 22 }} />,
  },
  {
    number: "02",
    title: "Architect",
    description: "Design the right AI solution and technology architecture.",
    accent: "#A78BFA",
    accentBg: "rgba(167,139,250,0.16)",
    borderGlow: "rgba(167,139,250,0.65)",
    tag: "BLUEPRINT & MODELS",
    icon: <AccountTreeOutlinedIcon sx={{ fontSize: 22 }} />,
  },
  {
    number: "03",
    title: "Develop",
    description: "Build intelligent applications, agents and integrations.",
    accent: "#22D3EE",
    accentBg: "rgba(34,211,238,0.16)",
    borderGlow: "rgba(34,211,238,0.65)",
    tag: "APPS & AGENTS",
    icon: <CodeOutlinedIcon sx={{ fontSize: 22 }} />,
  },
  {
    number: "04",
    title: "Deploy",
    description: "Deliver secure and scalable solutions.",
    accent: "#34D399",
    accentBg: "rgba(52,211,153,0.16)",
    borderGlow: "rgba(52,211,153,0.65)",
    tag: "SECURE LAUNCH",
    icon: <RocketLaunchOutlinedIcon sx={{ fontSize: 22 }} />,
  },
  {
    number: "05",
    title: "Evolve",
    description: "Continuously evaluate, optimize and improve.",
    accent: "#F472B6",
    accentBg: "rgba(244,114,182,0.16)",
    borderGlow: "rgba(244,114,182,0.65)",
    tag: "CONTINUOUS AI",
    icon: <AutorenewOutlinedIcon sx={{ fontSize: 22 }} />,
  },
];

function AIApproachVisual({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (idx: number) => void;
}) {
  const activeStep = APPROACH_STEPS[activeIndex] ?? APPROACH_STEPS[0];

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65 }}
      sx={{
        position: "relative",
        p: "1.5px",
        borderRadius: "24px",
        background:
          "linear-gradient(135deg, rgba(56,189,248,0.75) 0%, rgba(124,58,237,0.7) 50%, rgba(236,72,153,0.65) 100%)",
        boxShadow:
          "0 24px 60px rgba(2,6,23,0.52), 0 0 42px rgba(56,189,248,0.14)",
      }}
    >
      <Box
        sx={{
          position: "relative",
          borderRadius: "22.5px",
          overflow: "hidden",
          p: { xs: 2.5, sm: 3.2 },
          background:
            "radial-gradient(ellipse 65% 50% at 22% 18%, rgba(37,99,235,0.26), transparent 65%), radial-gradient(ellipse 60% 55% at 82% 84%, rgba(124,58,237,0.24), transparent 65%), linear-gradient(160deg, #050E21 0%, #0A1733 55%, #071024 100%)",
        }}
      >
        {/* Subtle technical grid overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: 0.22,
            backgroundImage:
              "linear-gradient(rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.16) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            maskImage:
              "radial-gradient(ellipse 85% 85% at 50% 50%, black 35%, transparent 100%)",
          }}
        />

        {/* Top Header Bar */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 2.8,
            pb: 1.6,
            borderBottom: "1px solid rgba(148,163,184,0.18)",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.9 }}>
            {["#38BDF8", "#A78BFA", "#34D399"].map((dot) => (
              <Box
                key={dot}
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: dot,
                  boxShadow: `0 0 10px ${dot}`,
                }}
              />
            ))}
            <Typography
              sx={{
                ml: 1,
                color: "#CBD5E1",
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              AI Delivery Lifecycle
            </Typography>
          </Box>
          <Typography
            sx={{
              color: activeStep.accent,
              fontSize: "0.7rem",
              fontWeight: 800,
              letterSpacing: "0.1em",
            }}
          >
            {activeStep.number} / 05
          </Typography>
        </Box>

        {/* Connected 5-Step Flow Visual */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            gap: 1.4,
          }}
        >
          {/* Animated Vertical Pipeline Beam */}
          <Box
            sx={{
              position: "absolute",
              left: { xs: 25, sm: 29 },
              top: 24,
              bottom: 24,
              width: 2,
              borderRadius: 4,
              background:
                "linear-gradient(180deg, #38BDF8 0%, #A78BFA 25%, #22D3EE 50%, #34D399 75%, #F472B6 100%)",
              opacity: 0.35,
              pointerEvents: "none",
            }}
          >
            <Box
              component={motion.div}
              animate={{ top: ["0%", "84%", "0%"] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              sx={{
                position: "absolute",
                left: -2,
                width: 6,
                height: 44,
                borderRadius: 6,
                background:
                  "linear-gradient(180deg, transparent, #FFFFFF, #38BDF8, transparent)",
                filter: "blur(1px)",
                boxShadow: "0 0 14px #38BDF8",
              }}
            />
          </Box>

          {APPROACH_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            const indent = idx % 2 === 1 ? { xs: 0, sm: 2.2 } : 0;

            return (
              <Box
                key={step.number}
                onMouseEnter={() => onSelect(idx)}
                onClick={() => onSelect(idx)}
                sx={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  gap: { xs: 1.6, sm: 2 },
                  pl: indent,
                  cursor: "pointer",
                  transition: "transform 0.28s ease",
                  transform: isActive ? "translateX(6px)" : "translateX(0)",
                }}
              >
                {/* Glowing Step Node */}
                <Box
                  sx={{
                    width: { xs: 52, sm: 60 },
                    height: { xs: 52, sm: 60 },
                    flexShrink: 0,
                    borderRadius: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: isActive ? "#FFFFFF" : step.accent,
                    background: isActive
                      ? `linear-gradient(135deg, ${step.accent} 0%, #1E293B 130%)`
                      : step.accentBg,
                    border: "1.5px solid",
                    borderColor: isActive
                      ? step.accent
                      : "rgba(148,163,184,0.28)",
                    boxShadow: isActive
                      ? `0 0 24px ${step.borderGlow}`
                      : "none",
                    transition: "all 0.28s ease",
                  }}
                >
                  {step.icon}
                </Box>

                {/* Step Mini-Panel */}
                <Box
                  sx={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1.5,
                    px: { xs: 1.8, sm: 2.2 },
                    py: { xs: 1.25, sm: 1.45 },
                    borderRadius: "14px",
                    background: isActive
                      ? "linear-gradient(135deg, rgba(15,27,54,0.95) 0%, rgba(11,20,42,0.92) 100%)"
                      : "rgba(15,23,42,0.62)",
                    border: "1px solid",
                    borderColor: isActive
                      ? step.borderGlow
                      : "rgba(148,163,184,0.16)",
                    boxShadow: isActive
                      ? `0 12px 30px rgba(2,6,23,0.45)`
                      : "none",
                    transition: "all 0.28s ease",
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        color: step.accent,
                        fontSize: "0.66rem",
                        fontWeight: 800,
                        letterSpacing: "0.12em",
                        mb: 0.2,
                      }}
                    >
                      STEP {step.number} · {step.tag}
                    </Typography>
                    <Typography
                      sx={{
                        color: "#FFFFFF",
                        fontWeight: 800,
                        fontSize: { xs: "0.96rem", sm: "1.02rem" },
                      }}
                    >
                      {step.title}
                    </Typography>
                  </Box>

                  {/* Mini Progress Signal Bars */}
                  <Box
                    sx={{
                      display: { xs: "none", sm: "flex" },
                      alignItems: "flex-end",
                      gap: 0.5,
                      height: 22,
                    }}
                  >
                    {[1, 2, 3, 4, 5].map((bar) => (
                      <Box
                        key={bar}
                        sx={{
                          width: 4,
                          height: `${4 + bar * 3.5}px`,
                          borderRadius: 2,
                          backgroundColor:
                            bar <= idx + 1
                              ? step.accent
                              : "rgba(148,163,184,0.2)",
                          boxShadow:
                            isActive && bar <= idx + 1
                              ? `0 0 8px ${step.accent}`
                              : "none",
                          transition: "all 0.28s ease",
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>

        {/* Bottom Caption Loop */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            mt: 2.6,
            pt: 1.5,
            borderTop: "1px solid rgba(148,163,184,0.18)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography
            sx={{
              color: "#94A3B8",
              fontSize: "0.72rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
            }}
          >
            Continuous Feedback Loop
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
            <Box
              sx={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: "#34D399",
                boxShadow: "0 0 10px #34D399",
              }}
            />
            <Typography
              sx={{
                color: "#CBD5E1",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
              }}
            >
              Enterprise Ready
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function AboutPage() {
  const [activeStep, setActiveStep] = useState(0);
  return (
    <>
      <SeoHead
        title="About Us"
        description="Learn about LogicoreOne's mission, vision, and engineering principles for building practical AI, automation, and modern software."
        path="/about"
      />
      {/* =========================================
          ABOUT HERO
      ========================================== */}

      <AboutHero />

      {/* =========================================
          WHO WE ARE (Text-Only Section)
      ========================================== */}

      <Box
        component="section"
        sx={{
          position: "relative",
          pt: { xs: 3.5, md: 4.5 },
          pb: { xs: 2, md: 2.5 },
          px: { xs: 1.5, sm: 2.5, md: 3 },
          backgroundColor: "#050B18",
        }}
      >
        {/* Hover-revealed Emerald -> Cyan -> Blue gradient border */}
        <Box
          sx={{
            position: "relative",
            p: "2px",
            borderRadius: { xs: "18px", md: "22px" },
            backgroundColor: "rgba(148,163,184,0.14)",
            transition: "box-shadow 0.35s ease",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              borderRadius: "inherit",
              background:
                "linear-gradient(135deg, #10B981 0%, #06B6D4 48%, #3B82F6 100%)",
              opacity: 0,
              transition: "opacity 0.35s ease",
              pointerEvents: "none",
              zIndex: 0,
            },
            "&:hover": {
              boxShadow:
                "0 0 34px rgba(16,185,129,0.26), 0 0 48px rgba(6,182,212,0.18)",
            },
            "&:hover::before": {
              opacity: 1,
            },
          }}
        >
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              borderRadius: { xs: "16px", md: "20px" },
              py: { xs: 7, md: 9.5 },
              overflow: "hidden",
              background:
                "radial-gradient(ellipse 60% 55% at 14% 22%, rgba(37,99,235,0.24), transparent 65%), radial-gradient(ellipse 55% 50% at 88% 78%, rgba(124,58,237,0.22), transparent 65%), radial-gradient(ellipse 45% 40% at 50% 50%, rgba(6,182,212,0.10), transparent 70%), linear-gradient(180deg, #061124 0%, #0A1834 52%, #07111F 100%)",
            }}
          >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1.18fr 0.82fr" },
              gap: { xs: 4.5, md: 7 },
              alignItems: "center",
            }}
          >
            {/* Narrative Column */}
            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
            >
              <Typography
                sx={{
                  color: "#38BDF8",
                  fontSize: "0.82rem",
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  mb: 1.8,
                }}
              >
                WHO WE ARE
              </Typography>

              <Typography
                component="h2"
                sx={{
                  color: "#FFFFFF",
                  fontWeight: 800,
                  letterSpacing: "-0.035em",
                  lineHeight: 1.08,
                  fontSize: { xs: "2.1rem", sm: "2.6rem", md: "3.1rem" },
                  mb: 2.5,
                }}
              >
                An AI-First
                <Box
                  component="span"
                  sx={{
                    display: "block",
                    background:
                      "linear-gradient(90deg, #60A5FA 0%, #A78BFA 55%, #22D3EE 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Technology Company
                </Box>
              </Typography>

              <Typography
                sx={{
                  color: "#CBD5E1",
                  fontSize: { xs: "1rem", md: "1.06rem" },
                  lineHeight: 1.85,
                  mb: 2,
                }}
              >
                LogicoreOne is a next-generation technology company focused on
                advanced artificial intelligence, intelligent automation, data
                analytics and modern software solutions.
              </Typography>

              <Typography
                sx={{
                  color: "#CBD5E1",
                  fontSize: { xs: "1rem", md: "1.06rem" },
                  lineHeight: 1.85,
                }}
              >
                We bring together innovation, engineering expertise and
                business-focused thinking to develop intelligent solutions that
                address complex challenges and create meaningful business value.
              </Typography>
            </Box>

            {/* 4 Key Highlights Column (Text-only glass card) */}
            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              sx={{
                p: { xs: 3, md: 3.8 },
                borderRadius: "20px",
                background:
                  "linear-gradient(155deg, rgba(15,25,46,0.88) 0%, rgba(10,18,34,0.94) 100%)",
                border: "1px solid rgba(56,189,248,0.24)",
                boxShadow: "0 20px 50px rgba(0,0,0,0.34)",
                display: "flex",
                flexDirection: "column",
                gap: 2.2,
              }}
            >
              {[
                "Advanced AI & Intelligent Systems",
                "Business-Focused Innovation",
                "Future-Ready Technology Solutions",
                "Human-Centered AI Development",
              ].map((item) => (
                <Box
                  key={item}
                  sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
                >
                  <CheckCircleOutlinedIcon
                    sx={{
                      color: "#38BDF8",
                      fontSize: 22,
                      flexShrink: 0,
                    }}
                  />
                  <Typography
                    sx={{
                      color: "#F1F5F9",
                      fontWeight: 600,
                      fontSize: "0.98rem",
                      lineHeight: 1.45,
                    }}
                  >
                    {item}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <Divider
            sx={{
              my: { xs: 5, md: 6.5 },
              borderColor: "rgba(148,163,184,0.18)",
            }}
          />

          {/* 3-Column Company Facts Cards (Static with Colored Borders) */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
              gap: { xs: 2.5, md: 3 },
              textAlign: "center",
            }}
          >
            {[
              {
                icon: <LocationOnOutlinedIcon sx={{ fontSize: 28 }} />,
                color: "#60A5FA",
                borderGradient: "linear-gradient(135deg, #60A5FA 0%, #2563EB 100%)",
                bg: "linear-gradient(145deg, rgba(37,99,235,0.28) 0%, rgba(15,25,46,0.94) 100%)",
                title: "Company Location",
                subtitle: "Sterling, Virginia, USA",
              },
              {
                icon: <PsychologyOutlinedIcon sx={{ fontSize: 28 }} />,
                color: "#A78BFA",
                borderGradient: "linear-gradient(135deg, #A78BFA 0%, #7C3AED 100%)",
                bg: "linear-gradient(145deg, rgba(124,58,237,0.28) 0%, rgba(24,16,46,0.94) 100%)",
                title: "Core Focus",
                subtitle: "Artificial Intelligence",
              },
              {
                icon: <TrackChangesOutlinedIcon sx={{ fontSize: 28 }} />,
                color: "#22D3EE",
                borderGradient: "linear-gradient(135deg, #22D3EE 0%, #0891B2 100%)",
                bg: "linear-gradient(145deg, rgba(6,182,212,0.26) 0%, rgba(8,28,42,0.94) 100%)",
                title: "Business Objective",
                subtitle: "Intelligent Transformation",
              },
            ].map((fact) => (
              <Box
                key={fact.title}
                sx={{
                  p: "1.5px",
                  borderRadius: "18px",
                  background: fact.borderGradient,
                  height: "100%",
                }}
              >
                <Box
                  sx={{
                    height: "100%",
                    px: 3,
                    py: 3.2,
                    borderRadius: "16.5px",
                    background: fact.bg,
                  }}
                >
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 1.2,
                      color: fact.color,
                    }}
                  >
                    {fact.icon}
                  </Box>
                  <Typography
                    component="h3"
                    sx={{
                      color: "#FFFFFF",
                      fontWeight: 800,
                      fontSize: "1.08rem",
                      mb: 0.5,
                    }}
                  >
                    {fact.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#CBD5E1",
                      fontSize: "0.95rem",
                    }}
                  >
                    {fact.subtitle}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
          </Box>
        </Box>
      </Box>

      {/* =========================================
          OUR MISSION & VISION
      ========================================== */}

      <Box
        component="section"
        sx={{
          position: "relative",
          pt: { xs: 2, md: 2.5 },
          pb: { xs: 3.5, md: 4.5 },
          px: { xs: 1.5, sm: 2.5, md: 3 },
          backgroundColor: "#050B18",
        }}
      >
        {/* Hover-revealed Blue -> Violet -> Pink gradient border */}
        <Box
          sx={{
            position: "relative",
            p: "2px",
            borderRadius: { xs: "18px", md: "22px" },
            backgroundColor: "rgba(148,163,184,0.14)",
            transition: "box-shadow 0.35s ease",
            "&::before": {
              content: '""',
              position: "absolute",
              inset: 0,
              borderRadius: "inherit",
              background:
                "linear-gradient(135deg, #38BDF8 0%, #8B5CF6 52%, #EC4899 100%)",
              opacity: 0,
              transition: "opacity 0.35s ease",
              pointerEvents: "none",
              zIndex: 0,
            },
            "&:hover": {
              boxShadow:
                "0 0 34px rgba(139,92,246,0.28), 0 0 48px rgba(236,72,153,0.18)",
            },
            "&:hover::before": {
              opacity: 1,
            },
          }}
        >
          <Box
            sx={{
              position: "relative",
              zIndex: 1,
              overflow: "hidden",
              borderRadius: { xs: "16px", md: "20px" },
              py: { xs: 6, md: 8 },
              backgroundImage: `url("${import.meta.env.BASE_URL}images/mission-vision-bg.jpg")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Balanced dark overlay so the globe & skyline stay visible with strong text contrast */}
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                zIndex: 0,
                pointerEvents: "none",
                background:
                  "linear-gradient(180deg, rgba(2,6,23,0.62) 0%, rgba(2,6,23,0.56) 50%, rgba(2,6,23,0.72) 100%)",
              }}
            />

            <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
              {/* Heading */}
              <Box
                component={motion.div}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65 }}
                sx={{
                  textAlign: "center",
                  maxWidth: 760,
                  mx: "auto",
                  mb: { xs: 4, md: 5 },
                }}
              >
                <Typography
                  sx={{
                    color: "#38BDF8",
                    textTransform: "uppercase",
                    letterSpacing: "0.14em",
                    fontWeight: 800,
                    fontSize: { xs: "0.76rem", md: "0.84rem" },
                    mb: 1.2,
                  }}
                >
                  Our Mission &amp; Vision
                </Typography>

                <Typography
                  component="h2"
                  sx={{
                    color: "#FFFFFF",
                    fontWeight: 800,
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                    fontSize: { xs: "1.9rem", sm: "2.35rem", md: "2.85rem" },
                    mb: 1.6,
                    textShadow: "0 4px 24px rgba(2,6,23,0.65)",
                  }}
                >
                  Our Purpose.{" "}
                  <Box
                    component="span"
                    sx={{
                      background:
                        "linear-gradient(90deg, #60A5FA 0%, #A78BFA 55%, #22D3EE 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Our Vision for Tomorrow.
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    color: "#E2E8F0",
                    fontSize: { xs: "0.94rem", md: "1.02rem" },
                    lineHeight: 1.7,
                    maxWidth: 660,
                    mx: "auto",
                    textShadow: "0 2px 16px rgba(2,6,23,0.7)",
                  }}
                >
                  Driven by innovation and guided by purpose, we are committed to
                  building intelligent technologies that empower businesses, enhance
                  human potential and shape a better future.
                </Typography>
              </Box>

              {/* Compact Mission & Vision Cards (Text + Icon only, no card images) */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
                  gap: { xs: 2.5, md: 3 },
                  maxWidth: 820,
                  mx: "auto",
                }}
              >
                {[
                  {
                    title: "Our Mission",
                    icon: <TrackChangesOutlinedIcon sx={{ fontSize: 30 }} />,
                    iconColor: "#38BDF8",
                    bodyBg:
                      "linear-gradient(155deg, rgba(7,25,50,0.82) 0%, rgba(9,29,56,0.90) 100%)",
                    borderColor: "rgba(56,189,248,0.38)",
                    hoverBorder: "rgba(56,189,248,0.85)",
                    hoverShadow: "0 18px 42px rgba(14,165,233,0.28)",
                    description:
                      "To empower businesses through advanced AI solutions, intelligent automation and innovative technologies that solve complex challenges, enhance productivity and deliver sustainable business value.",
                    initialX: -20,
                    delay: 0,
                  },
                  {
                    title: "Our Vision",
                    icon: <VisibilityOutlinedIcon sx={{ fontSize: 30 }} />,
                    iconColor: "#A78BFA",
                    bodyBg:
                      "linear-gradient(155deg, rgba(23,14,51,0.82) 0%, rgba(32,18,66,0.90) 100%)",
                    borderColor: "rgba(167,139,250,0.40)",
                    hoverBorder: "rgba(167,139,250,0.86)",
                    hoverShadow: "0 18px 42px rgba(124,58,237,0.30)",
                    description:
                      "To shape a future where artificial intelligence transforms businesses, amplifies human capabilities and unlocks new possibilities through continuous innovation and responsible technology.",
                    initialX: 20,
                    delay: 0.08,
                  },
                ].map((card) => (
                  <Box
                    key={card.title}
                    component={motion.div}
                    initial={{ opacity: 0, x: card.initialX }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: card.delay }}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                      p: { xs: 2.5, sm: 2.8, md: 3 },
                      borderRadius: "16px",
                      background: card.bodyBg,
                      backdropFilter: "blur(12px)",
                      border: `1px solid ${card.borderColor}`,
                      boxShadow: "0 14px 36px rgba(2,6,23,0.42)",
                      transition:
                        "transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        borderColor: card.hoverBorder,
                        boxShadow: card.hoverShadow,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "flex-start",
                        color: card.iconColor,
                        mb: 1.4,
                      }}
                    >
                      {card.icon}
                    </Box>

                    <Typography
                      component="h3"
                      sx={{
                        color: "#FFFFFF",
                        fontWeight: 800,
                        fontSize: { xs: "1.2rem", md: "1.32rem" },
                        letterSpacing: "-0.02em",
                        mb: 1,
                      }}
                    >
                      {card.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: "#CBD5E1",
                        fontSize: { xs: "0.89rem", md: "0.93rem" },
                        lineHeight: 1.65,
                      }}
                    >
                      {card.description}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Container>
          </Box>
        </Box>
      </Box>

      {/* =========================================
          OUR CORE VALUES SECTION
      ========================================== */}

      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 10 },
          overflowX: "clip",
          backgroundColor: "background.default",
        }}
      >
        <Container maxWidth="lg">
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            sx={{
              maxWidth: 760,
              mb: { xs: 4.5, md: 5.5 },
            }}
          >
            <Typography
              sx={{
                color: "primary.main",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                fontWeight: 800,
                fontSize: { xs: "0.78rem", md: "0.86rem" },
                mb: 1.4,
              }}
            >
              Our Core Values
            </Typography>

            <Typography
              component="h2"
              sx={{
                color: "text.primary",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                fontSize: { xs: "2.1rem", sm: "2.55rem", md: "3rem" },
                mb: 2,
              }}
            >
              The Values That
              <Box
                component="span"
                sx={{
                  display: "block",
                  background:
                    "linear-gradient(90deg, #2563EB 0%, #7C3AED 55%, #06B6D4 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Define LogicoreOne
              </Box>
            </Typography>

            <Typography
              sx={{
                color: "text.secondary",
                lineHeight: 1.75,
                fontSize: { xs: "0.98rem", md: "1.06rem" },
              }}
            >
              Our values shape how we think, innovate, collaborate and build
              intelligent technologies that create a positive and lasting
              impact.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              gap: { xs: 3, md: 3.5 },
            }}
          >
            {values.map((value, index) => (
              <Box
                key={value.title}
                component={motion.div}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                sx={{
                  position: "relative",
                  height: "100%",
                  zIndex: 1,
                  "&:hover": {
                    zIndex: 10,
                  },
                  /* Back layer card */
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    borderRadius: "18px",
                    backgroundColor: (theme) =>
                      theme.palette.mode === "dark"
                        ? value.darkLayerBg
                        : value.lightLayerBg,
                    border: "1.5px solid",
                    borderColor: (theme) =>
                      theme.palette.mode === "dark"
                        ? value.darkBorder
                        : value.lightBorder,
                    opacity: 0.35,
                    transform: "translate(0px, 0px) rotate(0deg)",
                    transition:
                      "transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.38s ease",
                    zIndex: 0,
                    pointerEvents: "none",
                  },
                  /* Middle layer card */
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    inset: 0,
                    borderRadius: "18px",
                    backgroundColor: (theme) =>
                      theme.palette.mode === "dark"
                        ? value.darkBg
                        : value.lightBg,
                    border: "1.5px solid",
                    borderColor: (theme) =>
                      theme.palette.mode === "dark"
                        ? value.darkBorder
                        : value.lightBorder,
                    opacity: 0.55,
                    transform: "translate(0px, 0px) rotate(0deg)",
                    transition:
                      "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.34s ease",
                    zIndex: 1,
                    pointerEvents: "none",
                  },
                  "&:hover::after": {
                    opacity: 0.85,
                    transform: "translate(14px, 14px) rotate(3deg)",
                  },
                  "&:hover::before": {
                    opacity: 0.96,
                    transform: "translate(7px, 7px) rotate(1.5deg)",
                  },
                  "&:hover .value-card-face": {
                    transform: "translate(-4px, -6px)",
                    boxShadow: `0 22px 44px ${value.hoverShadow}`,
                  },
                }}
              >
                <Box
                  className="value-card-face"
                  sx={{
                    position: "relative",
                    zIndex: 2,
                    height: "100%",
                    p: { xs: 3, md: 3.4 },
                    borderRadius: "18px",
                    backgroundColor: (theme) =>
                      theme.palette.mode === "dark"
                        ? value.darkBg
                        : value.lightBg,
                    border: "2px solid",
                    borderColor: (theme) =>
                      theme.palette.mode === "dark"
                        ? value.darkBorder
                        : value.lightBorder,
                    transition:
                      "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.34s ease",
                  }}
                >
                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "flex-start",
                      color: (theme) =>
                        theme.palette.mode === "dark"
                          ? value.darkIcon
                          : value.lightIcon,
                      mb: 2.2,
                    }}
                  >
                    {value.icon}
                  </Box>

                  <Typography
                    component="h3"
                    sx={{
                      color: "text.primary",
                      fontWeight: 800,
                      fontSize: { xs: "1.12rem", md: "1.2rem" },
                      letterSpacing: "-0.015em",
                      mb: 1.3,
                    }}
                  >
                    {value.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "text.secondary",
                      fontSize: { xs: "0.94rem", md: "0.96rem" },
                      lineHeight: 1.72,
                    }}
                  >
                    {value.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* =========================================
          OUR APPROACH TO AI
      ========================================== */}

      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 11 },
          overflowX: "clip",
          background:
            "radial-gradient(ellipse 55% 45% at 15% 25%, rgba(37,99,235,0.20), transparent 65%), radial-gradient(ellipse 50% 45% at 85% 75%, rgba(124,58,237,0.18), transparent 65%), linear-gradient(155deg, #020617 0%, #07111F 52%, #0C152B 100%)",
          borderTop: "1px solid rgba(56,189,248,0.14)",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "0.95fr 1.05fr" },
              gap: { xs: 5, md: 7 },
              alignItems: "center",
            }}
          >
            {/* Left Side: Interactive 5-Step AI Pipeline Visual */}
            <AIApproachVisual
              activeIndex={activeStep}
              onSelect={setActiveStep}
            />

            {/* Right Side: Heading + 5 Steps */}
            <Box
              component={motion.div}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
            >
              <Typography
                sx={{
                  color: "#38BDF8",
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  fontWeight: 800,
                  fontSize: { xs: "0.78rem", md: "0.85rem" },
                  mb: 1.5,
                }}
              >
                Our Approach to AI
              </Typography>

              <Typography
                component="h2"
                sx={{
                  color: "#FFFFFF",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  letterSpacing: "-0.03em",
                  fontSize: { xs: "2rem", sm: "2.45rem", md: "2.85rem" },
                  mb: 3.5,
                }}
              >
                From Vision to{" "}
                <Box
                  component="span"
                  sx={{
                    display: "block",
                    background:
                      "linear-gradient(90deg, #60A5FA 0%, #A78BFA 55%, #22D3EE 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Intelligent Solutions
                </Box>
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.75,
                }}
              >
                {APPROACH_STEPS.map((step, idx) => {
                  const isActive = idx === activeStep;
                  return (
                    <Box
                      key={step.number}
                      onMouseEnter={() => setActiveStep(idx)}
                      onFocus={() => setActiveStep(idx)}
                      tabIndex={0}
                      sx={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 2.2,
                        p: { xs: 2, sm: 2.25 },
                        borderRadius: "16px",
                        backgroundColor: isActive
                          ? "rgba(15,27,54,0.88)"
                          : "rgba(15,23,42,0.48)",
                        border: "1px solid",
                        borderColor: isActive
                          ? step.borderGlow
                          : "rgba(148,163,184,0.16)",
                        boxShadow: isActive
                          ? `0 12px 28px rgba(2,6,23,0.4), 0 0 18px ${step.accentBg}`
                          : "none",
                        cursor: "pointer",
                        outline: "none",
                        transition: "all 0.28s ease",
                        transform: isActive
                          ? "translateX(6px)"
                          : "translateX(0)",
                      }}
                    >
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: "50%",
                          flexShrink: 0,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 800,
                          fontSize: "0.95rem",
                          color: isActive ? "#FFFFFF" : step.accent,
                          backgroundColor: isActive
                            ? step.accent
                            : step.accentBg,
                          border: "1.5px solid",
                          borderColor: step.accent,
                          boxShadow: isActive
                            ? `0 0 16px ${step.borderGlow}`
                            : "none",
                          transition: "all 0.28s ease",
                        }}
                      >
                        {step.number}
                      </Box>

                      <Box>
                        <Typography
                          component="h3"
                          sx={{
                            color: "#FFFFFF",
                            fontWeight: 800,
                            fontSize: { xs: "1.06rem", md: "1.14rem" },
                            mb: 0.4,
                          }}
                        >
                          {step.title}
                        </Typography>
                        <Typography
                          sx={{
                            color: "#CBD5E1",
                            fontSize: { xs: "0.92rem", md: "0.96rem" },
                            lineHeight: 1.6,
                          }}
                        >
                          {step.description}
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
}

export default AboutPage;