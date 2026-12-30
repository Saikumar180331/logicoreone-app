import { useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import TrackChangesOutlinedIcon from "@mui/icons-material/TrackChangesOutlined";
import MemoryOutlinedIcon from "@mui/icons-material/MemoryOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import { motion } from "framer-motion";

interface ReasonCardData {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  accent: string;
  accentDark: string;
  glow: string;
  iconBgDark: string;
  iconBgLight: string;
  borderGradient: string;
}

const reasons: ReasonCardData[] = [
  {
    id: "ai-expertise",
    title: "Advanced AI Expertise",
    description:
      "Harnessing next-generation AI technologies to solve complex business challenges.",
    icon: <PsychologyOutlinedIcon sx={{ fontSize: 30 }} />,
    accent: "#A78BFA",
    accentDark: "#7C3AED",
    glow: "rgba(139, 92, 246, 0.34)",
    iconBgDark: "rgba(139, 92, 246, 0.14)",
    iconBgLight: "rgba(124, 58, 237, 0.10)",
    borderGradient: "linear-gradient(135deg, #A78BFA 0%, #7C3AED 55%, #C084FC 100%)",
  },
  {
    id: "customized-solutions",
    title: "Customized AI Solutions",
    description:
      "Developing intelligent solutions tailored to your business goals and operational needs.",
    icon: <TrackChangesOutlinedIcon sx={{ fontSize: 30 }} />,
    accent: "#60A5FA",
    accentDark: "#2563EB",
    glow: "rgba(59, 130, 246, 0.34)",
    iconBgDark: "rgba(59, 130, 246, 0.14)",
    iconBgLight: "rgba(37, 99, 235, 0.10)",
    borderGradient: "linear-gradient(135deg, #60A5FA 0%, #2563EB 55%, #38BDF8 100%)",
  },
  {
    id: "engineering-excellence",
    title: "Engineering Excellence",
    description:
      "Building reliable, scalable and high-performance intelligent systems.",
    icon: <MemoryOutlinedIcon sx={{ fontSize: 30 }} />,
    accent: "#22D3EE",
    accentDark: "#0891B2",
    glow: "rgba(6, 182, 212, 0.34)",
    iconBgDark: "rgba(6, 182, 212, 0.14)",
    iconBgLight: "rgba(8, 145, 178, 0.10)",
    borderGradient: "linear-gradient(135deg, #22D3EE 0%, #0891B2 55%, #67E8F9 100%)",
  },
  {
    id: "security-responsible-ai",
    title: "Security & Responsible AI",
    description:
      "Prioritizing data protection, transparency and responsible AI development.",
    icon: <VerifiedUserOutlinedIcon sx={{ fontSize: 30 }} />,
    accent: "#34D399",
    accentDark: "#059669",
    glow: "rgba(16, 185, 129, 0.32)",
    iconBgDark: "rgba(16, 185, 129, 0.14)",
    iconBgLight: "rgba(5, 150, 105, 0.10)",
    borderGradient: "linear-gradient(135deg, #34D399 0%, #059669 55%, #6EE7B7 100%)",
  },
  {
    id: "continuous-innovation",
    title: "Continuous Innovation",
    description:
      "Exploring emerging AI technologies to help businesses prepare for the future.",
    icon: <LightbulbOutlinedIcon sx={{ fontSize: 30 }} />,
    accent: "#FBBF24",
    accentDark: "#D97706",
    glow: "rgba(245, 158, 11, 0.32)",
    iconBgDark: "rgba(245, 158, 11, 0.14)",
    iconBgLight: "rgba(217, 119, 6, 0.10)",
    borderGradient: "linear-gradient(135deg, #FBBF24 0%, #D97706 55%, #FCD34D 100%)",
  },
  {
    id: "business-centric",
    title: "Business-Centric Approach",
    description:
      "Aligning AI innovation with operational efficiency, measurable value and long-term growth.",
    icon: <TrendingUpOutlinedIcon sx={{ fontSize: 30 }} />,
    accent: "#F472B6",
    accentDark: "#DB2777",
    glow: "rgba(236, 72, 153, 0.32)",
    iconBgDark: "rgba(236, 72, 153, 0.14)",
    iconBgLight: "rgba(219, 39, 119, 0.10)",
    borderGradient: "linear-gradient(135deg, #F472B6 0%, #DB2777 55%, #F9A8D4 100%)",
  },
];

function ReasonCard3D({
  card,
  index,
}: {
  card: ReasonCardData;
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 7,
      ry: (nx - 0.5) * 8,
      px: nx * 100,
      py: ny * 100,
    });
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, px: 50, py: 50 });
  };

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      sx={{ perspective: "1000px", height: "100%" }}
    >
      <Box
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") setHovered(true);
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        sx={{
          position: "relative",
          height: "100%",
          p: "1.5px",
          borderRadius: "20px",
          background: (theme) =>
            hovered
              ? card.borderGradient
              : theme.palette.mode === "dark"
                ? `linear-gradient(135deg, ${card.accent}99 0%, ${card.accentDark}66 55%, ${card.accent}88 100%)`
                : `linear-gradient(135deg, ${card.accentDark}88 0%, ${card.accent}55 55%, ${card.accentDark}77 100%)`,
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${hovered ? -6 : 0}px)`,
          boxShadow: (theme) =>
            hovered
              ? `0 24px 55px -12px ${card.glow}, 0 10px 24px rgba(2,6,23,0.32)`
              : theme.palette.mode === "dark"
                ? `0 14px 36px rgba(2,6,23,0.30), 0 0 18px ${card.glow.replace("0.32", "0.14").replace("0.34", "0.14")}`
                : `0 12px 32px rgba(15,23,42,0.06), 0 0 14px ${card.glow.replace("0.32", "0.10").replace("0.34", "0.10")}`,
          transition:
            "transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.3s ease, background 0.3s ease",
          "@media (prefers-reduced-motion: reduce)": {
            transform: "none",
          },
        }}
      >
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            height: "100%",
            borderRadius: "19px",
            p: { xs: 3, md: 3.5 },
            display: "flex",
            flexDirection: "column",
            background: (theme) =>
              theme.palette.mode === "dark"
                ? "linear-gradient(155deg, rgba(15,25,46,0.92) 0%, rgba(10,18,34,0.96) 100%)"
                : "linear-gradient(155deg, rgba(255,255,255,0.96) 0%, rgba(244,247,255,0.94) 100%)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
          }}
        >
          {/* Subtle cursor spotlight sheen */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.3s ease",
              background: `radial-gradient(240px circle at ${tilt.px}% ${tilt.py}%, ${card.glow.replace("0.32", "0.14").replace("0.34", "0.14")}, transparent 68%)`,
            }}
          />

          {/* Floating & glowing individual symbol */}
          <Box
            aria-hidden="true"
            sx={{
              position: "relative",
              zIndex: 1,
              width: 50,
              height: 50,
              mb: 2.5,
              borderRadius: "14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: (theme) =>
                theme.palette.mode === "dark" ? card.accent : card.accentDark,
              backgroundColor: (theme) =>
                theme.palette.mode === "dark"
                  ? card.iconBgDark
                  : card.iconBgLight,
              border: (theme) =>
                theme.palette.mode === "dark"
                  ? `1px solid ${card.accent}3A`
                  : `1px solid ${card.accentDark}28`,
              boxShadow: (theme) =>
                theme.palette.mode === "dark"
                  ? hovered
                    ? `0 0 24px ${card.glow}`
                    : `0 0 12px ${card.glow.replace("0.32", "0.16").replace("0.34", "0.16")}`
                  : "none",
              transition: "box-shadow 0.3s ease, transform 0.3s ease",
              "@keyframes lco-why-icon-float": {
                "0%, 100%": { transform: "translateY(0px)" },
                "50%": { transform: "translateY(-4px)" },
              },
              animation: `lco-why-icon-float ${4.8 + index * 0.35}s ease-in-out infinite`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          >
            {card.icon}
          </Box>

          {/* Card Title */}
          <Typography
            component="h3"
            sx={{
              position: "relative",
              zIndex: 1,
              color: "text.primary",
              fontWeight: 800,
              fontSize: { xs: "1.12rem", md: "1.2rem" },
              letterSpacing: "-0.015em",
              lineHeight: 1.25,
              mb: 1.2,
            }}
          >
            {card.title}
          </Typography>

          {/* Card Description */}
          <Typography
            sx={{
              position: "relative",
              zIndex: 1,
              color: "text.secondary",
              fontSize: "0.94rem",
              lineHeight: 1.65,
            }}
          >
            {card.description}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

function WhyChooseUsSection() {
  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 8, md: 11 },
        overflowX: "clip",
        overflowY: "hidden",
        background: (theme) =>
          theme.palette.mode === "dark"
            ? "radial-gradient(ellipse 58% 48% at 22% 18%, rgba(124,58,237,0.18), transparent 62%), radial-gradient(ellipse 55% 48% at 80% 82%, rgba(37,99,235,0.18), transparent 65%), linear-gradient(180deg, #07111F 0%, #0B1530 52%, #07111F 100%)"
            : "radial-gradient(ellipse 58% 48% at 20% 20%, rgba(124,58,237,0.07), transparent 62%), radial-gradient(ellipse 55% 48% at 80% 80%, rgba(37,99,235,0.08), transparent 65%), linear-gradient(180deg, #F8FAFC 0%, #EEF2FF 52%, #F8FAFC 100%)",
        borderTop: (theme) =>
          theme.palette.mode === "dark"
            ? "1px solid rgba(139,92,246,0.18)"
            : "1px solid rgba(37,99,235,0.10)",
        borderBottom: (theme) =>
          theme.palette.mode === "dark"
            ? "1px solid rgba(56,189,248,0.14)"
            : "1px solid rgba(37,99,235,0.10)",
      }}
    >
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        {/* Tight, clean centered heading & description */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          sx={{
            textAlign: "center",
            maxWidth: 780,
            mx: "auto",
            mb: { xs: 5, md: 6.5 },
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: "text.primary",
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.1,
              fontSize: { xs: "2.05rem", sm: "2.6rem", md: "3.15rem" },
              mb: 2,
            }}
          >
            Why LogicoreOne?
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
              Built for an Intelligent Future.
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "text.secondary",
              fontSize: { xs: "1rem", md: "1.08rem" },
              lineHeight: 1.75,
              maxWidth: 700,
              mx: "auto",
            }}
          >
            We combine AI-first innovation, advanced engineering and
            business-focused strategies to deliver intelligent, reliable and
            future-ready solutions that create lasting business value.
          </Typography>
        </Box>

        {/* Balanced 3x2 Desktop Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(3, 1fr)",
            },
            gap: { xs: 2.5, md: 3 },
            alignItems: "stretch",
          }}
        >
          {reasons.map((card, index) => (
            <ReasonCard3D key={card.id} card={card} index={index} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default WhyChooseUsSection;
