import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Typography,
} from "@mui/material";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import SmartToyRoundedIcon from "@mui/icons-material/SmartToyRounded";
import StorageRoundedIcon from "@mui/icons-material/StorageRounded";
import PsychologyRoundedIcon from "@mui/icons-material/PsychologyRounded";
import SettingsSuggestRoundedIcon from "@mui/icons-material/SettingsSuggestRounded";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { motion } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";

interface SolutionCardData {
  id: string;
  title: string;
  teaser: string;
  description: string;
  highlights: string[];
  image: string;
  icon: React.ReactNode;
  accent: string;
  panelBg: string;
  borderGradient: string;
  glow: string;
  badgeBg: string;
  chipBg: string;
  chipColor: string;
  zoomDuration: number;
  zoomDelay: number;
}

const solutionCards: SolutionCardData[] = [
  {
    id: "generative-ai",
    title: "Generative AI",
    teaser: "Create intelligent applications and content.",
    description:
      "Develop intelligent AI applications that generate content, understand context, enhance creativity and accelerate business productivity.",
    highlights: ["Copilots", "Content Generation", "Summarization"],
    image: `${import.meta.env.BASE_URL}images/solutions/generative-ai.jpg`,
    icon: <AutoAwesomeRoundedIcon sx={{ fontSize: 26 }} />,
    accent: "#C084FC",
    panelBg: "linear-gradient(135deg, rgba(46,16,101,0.84) 0%, rgba(24,10,56,0.92) 100%)",
    borderGradient: "linear-gradient(135deg, #A855F7 0%, #7C3AED 50%, #E879F9 100%)",
    glow: "rgba(139, 92, 246, 0.42)",
    badgeBg: "linear-gradient(145deg, #A855F7 0%, #6D28D9 60%, #4C1D95 100%)",
    chipBg: "rgba(168, 85, 247, 0.22)",
    chipColor: "#E9D5FF",
    zoomDuration: 15,
    zoomDelay: 0,
  },
  {
    id: "ai-agents",
    title: "AI Agents",
    teaser: "Reason, plan and execute complex tasks.",
    description:
      "Build autonomous AI agents that reason, plan, use tools and execute complex business workflows with human oversight.",
    highlights: ["Multi-Step Planning", "Tool Calling", "Human Oversight"],
    image: `${import.meta.env.BASE_URL}images/solutions/ai-agents.jpg`,
    icon: <SmartToyRoundedIcon sx={{ fontSize: 26 }} />,
    accent: "#60A5FA",
    panelBg: "linear-gradient(135deg, rgba(15,43,92,0.84) 0%, rgba(7,22,52,0.92) 100%)",
    borderGradient: "linear-gradient(135deg, #38BDF8 0%, #2563EB 55%, #60A5FA 100%)",
    glow: "rgba(37, 99, 235, 0.44)",
    badgeBg: "linear-gradient(145deg, #38BDF8 0%, #2563EB 60%, #1E3A8A 100%)",
    chipBg: "rgba(59, 130, 246, 0.22)",
    chipColor: "#DBEAFE",
    zoomDuration: 17,
    zoomDelay: -3,
  },
  {
    id: "enterprise-rag",
    title: "Enterprise RAG",
    teaser: "Ground AI in trusted business knowledge.",
    description:
      "Connect advanced AI models with enterprise knowledge to deliver accurate, context-aware and relevant information.",
    highlights: ["Knowledge Search", "Grounded Q&A", "Data Pipelines"],
    image: `${import.meta.env.BASE_URL}images/solutions/enterprise-rag.jpg`,
    icon: <StorageRoundedIcon sx={{ fontSize: 26 }} />,
    accent: "#34D399",
    panelBg: "linear-gradient(135deg, rgba(6,58,52,0.84) 0%, rgba(4,32,31,0.92) 100%)",
    borderGradient: "linear-gradient(135deg, #34D399 0%, #0D9488 55%, #2DD4BF 100%)",
    glow: "rgba(16, 185, 129, 0.40)",
    badgeBg: "linear-gradient(145deg, #34D399 0%, #059669 60%, #064E3B 100%)",
    chipBg: "rgba(16, 185, 129, 0.22)",
    chipColor: "#D1FAE5",
    zoomDuration: 16,
    zoomDelay: -6,
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    teaser: "Predict patterns and support decisions.",
    description:
      "Develop intelligent learning systems that identify patterns, predict outcomes and support data-driven business decisions.",
    highlights: ["Forecasting", "Pattern Detection", "Decision Models"],
    image: `${import.meta.env.BASE_URL}images/solutions/machine-learning.jpg`,
    icon: <PsychologyRoundedIcon sx={{ fontSize: 26 }} />,
    accent: "#FBBF24",
    panelBg: "linear-gradient(135deg, rgba(78,34,8,0.86) 0%, rgba(38,16,4,0.93) 100%)",
    borderGradient: "linear-gradient(135deg, #FBBF24 0%, #EA580C 55%, #F59E0B 100%)",
    glow: "rgba(245, 158, 11, 0.40)",
    badgeBg: "linear-gradient(145deg, #FBBF24 0%, #EA580C 60%, #7C2D12 100%)",
    chipBg: "rgba(245, 158, 11, 0.22)",
    chipColor: "#FEF3C7",
    zoomDuration: 18,
    zoomDelay: -2,
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    teaser: "Streamline complex business workflows.",
    description:
      "Transform repetitive and complex business processes into intelligent, connected and efficient automated workflows.",
    highlights: ["Orchestration", "API Integration", "Smart Routing"],
    image: `${import.meta.env.BASE_URL}images/solutions/ai-automation.jpg`,
    icon: <SettingsSuggestRoundedIcon sx={{ fontSize: 26 }} />,
    accent: "#F472B6",
    panelBg: "linear-gradient(135deg, rgba(84,18,52,0.86) 0%, rgba(42,9,28,0.93) 100%)",
    borderGradient: "linear-gradient(135deg, #F472B6 0%, #DB2777 55%, #C026D3 100%)",
    glow: "rgba(236, 72, 153, 0.42)",
    badgeBg: "linear-gradient(145deg, #F472B6 0%, #DB2777 60%, #831843 100%)",
    chipBg: "rgba(236, 72, 153, 0.22)",
    chipColor: "#FCE7F3",
    zoomDuration: 15.5,
    zoomDelay: -5,
  },
];

interface TiltCardProps {
  card: SolutionCardData;
  index: number;
  expanded: boolean;
  onToggle: () => void;
  onClose: () => void;
}

function SolutionCard3D({
  card,
  index,
  expanded,
  onToggle,
  onClose,
}: TiltCardProps) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50 });

  const isRevealed = hovered || expanded;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 8,
      ry: (nx - 0.5) * 9,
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
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.07 }}
      sx={{
        perspective: "1000px",
        height: "100%",
        gridColumn: { xs: "auto", sm: index === 4 ? "1 / -1" : "auto", md: "auto" },
      }}
    >
      <Box
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        onClick={onToggle}
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") setHovered(true);
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onToggle();
          } else if (event.key === "Escape") {
            onClose();
          }
        }}
        sx={{
          position: "relative",
          height: "100%",
          minWidth: 0,
          minHeight: { xs: 230, sm: 245, lg: 255 },
          borderRadius: "18px",
          p: "1.5px",
          cursor: "pointer",
          outline: "none",
          background: isRevealed
            ? card.borderGradient
            : "rgba(148,163,184,0.22)",
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${isRevealed ? -6 : 0}px)`,
          boxShadow: isRevealed
            ? `0 26px 60px -12px ${card.glow}, 0 12px 28px rgba(2,6,23,0.45)`
            : "0 18px 40px rgba(2,6,23,0.24)",
          transition:
            "transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease, background 0.35s ease",
          "&:focus-visible": {
            background: card.borderGradient,
            boxShadow: `0 0 0 3px ${card.glow}, 0 22px 50px rgba(2,6,23,0.4)`,
          },
          "@media (prefers-reduced-motion: reduce)": {
            transform: "none",
          },
        }}
      >
        {/* Inner clipped card surface */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: "100%",
            minHeight: "inherit",
            borderRadius: "16.5px",
            overflow: "hidden",
            backgroundColor: "#050A18",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
          }}
        >
          {/* Animated breathing background image (headings stay stationary) */}
          <Box
            component="img"
            src={card.image}
            alt=""
            loading="lazy"
            decoding="async"
            sx={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 32%",
              zIndex: 0,
              willChange: "transform",
              "@keyframes lco-card-bg-zoom": {
                "0%, 100%": { transform: "scale(1.0) translate3d(0, 0, 0)" },
                "50%": { transform: "scale(1.1) translate3d(-1%, -1.5%, 0)" },
              },
              animation: `lco-card-bg-zoom ${card.zoomDuration}s ease-in-out ${card.zoomDelay}s infinite`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          />

          {/* Subtle dark vignette for crisp edge contrast */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              pointerEvents: "none",
              background:
                "linear-gradient(180deg, rgba(2,6,23,0.22) 0%, rgba(2,6,23,0.12) 38%, rgba(2,6,23,0.78) 100%)",
            }}
          />

          {/* Interactive cursor spotlight sheen */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 2,
              pointerEvents: "none",
              opacity: hovered ? 1 : 0,
              transition: "opacity 0.3s ease",
              background: `radial-gradient(280px circle at ${tilt.px}% ${tilt.py}%, ${card.glow.replace("0.4", "0.22").replace("0.42", "0.22").replace("0.44", "0.22")}, transparent 65%)`,
            }}
          />

          {/* Floating & rotating 3D symbol emblem */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              top: 11,
              left: 11,
              zIndex: 3,
              width: 34,
              height: 34,
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FFFFFF",
              background: card.badgeBg,
              border: "1px solid rgba(255,255,255,0.32)",
              boxShadow: `0 12px 26px ${card.glow}, inset 0 2px 4px rgba(255,255,255,0.35), inset 0 -4px 8px rgba(0,0,0,0.35)`,
              "@keyframes lco-symbol-float": {
                "0%, 100%": { transform: "translateY(0px) rotateY(-8deg) rotateZ(-2deg)" },
                "50%": { transform: "translateY(-5px) rotateY(10deg) rotateZ(2deg)" },
              },
              animation: `lco-symbol-float ${5.5 + index * 0.4}s ease-in-out infinite`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          >
            {card.icon}
          </Box>

          {/* Bottom frosted colored glass panel (stationary text; expands smoothly on hover/tap/focus) */}
          <Box
            sx={{
              position: "relative",
              zIndex: 3,
              m: 1,
              p: 1.35,
              borderRadius: "12px",
              background: card.panelBg,
              backdropFilter: "blur(14px)",
              WebkitBackdropFilter: "blur(14px)",
              border: "1px solid rgba(255,255,255,0.14)",
              boxShadow: "0 12px 32px rgba(2,6,23,0.35)",
              transition: "border-color 0.3s ease, box-shadow 0.3s ease",
              ...(isRevealed && {
                borderColor: `${card.accent}66`,
              }),
            }}
          >
            <Typography
              component="h3"
              sx={{
                color: "#FFFFFF",
                fontWeight: 800,
                fontSize: { xs: "0.96rem", lg: "0.92rem", xl: "0.98rem" },
                letterSpacing: "-0.02em",
                lineHeight: 1.18,
                mb: 0.45,
                overflowWrap: "break-word",
              }}
            >
              {card.title}
            </Typography>

            <Typography
              sx={{
                color: "rgba(241,245,249,0.88)",
                fontSize: { xs: "0.78rem", lg: "0.72rem", xl: "0.76rem" },
                lineHeight: 1.42,
                overflowWrap: "break-word",
              }}
            >
              {card.teaser}
            </Typography>

            {/* Smoothly expanded detail description + chips on hover / tap / focus */}
            <Box
              sx={{
                display: "grid",
                gridTemplateRows: isRevealed ? "1fr" : "0fr",
                opacity: isRevealed ? 1 : 0,
                transition:
                  "grid-template-rows 0.35s cubic-bezier(0.22,1,0.36,1), opacity 0.28s ease",
              }}
            >
              <Box sx={{ overflow: "hidden" }}>
                <Typography
                  sx={{
                    color: "rgba(226,232,240,0.92)",
                    fontSize: "0.84rem",
                    lineHeight: 1.6,
                    mt: 1.4,
                    pt: 1.3,
                    borderTop: "1px solid rgba(255,255,255,0.14)",
                  }}
                >
                  {card.description}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 0.75,
                    mt: 1.4,
                  }}
                >
                  {card.highlights.map((tag) => (
                    <Box
                      key={tag}
                      sx={{
                        px: 1.1,
                        py: 0.4,
                        borderRadius: "999px",
                        backgroundColor: card.chipBg,
                        border: `1px solid ${card.accent}44`,
                      }}
                    >
                      <Typography
                        sx={{
                          color: card.chipColor,
                          fontSize: "0.7rem",
                          fontWeight: 600,
                          lineHeight: 1.2,
                        }}
                      >
                        {tag}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

function SolutionsSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 9, md: 13 },
        overflowX: "clip",
        overflowY: "hidden",
        background:
          "radial-gradient(ellipse 65% 55% at 18% 15%, rgba(37,99,235,0.30), transparent 62%), radial-gradient(ellipse 60% 55% at 82% 82%, rgba(124,58,237,0.28), transparent 62%), radial-gradient(ellipse 50% 45% at 52% 45%, rgba(6,182,212,0.16), transparent 65%), linear-gradient(135deg, #030712 0%, #0A1633 48%, #101235 100%)",
        borderTop: "1px solid rgba(56,189,248,0.18)",
        borderBottom: "1px solid rgba(139,92,246,0.22)",
      }}
    >
      {/* Subtle masked neural grid overlay across the entire section */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.055) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 88% 85% at 50% 50%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 88% 85% at 50% 50%, #000 35%, transparent 100%)",
        }}
      />

      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        {/* Section Heading */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          sx={{
            textAlign: "center",
            maxWidth: 780,
            mx: "auto",
            mb: { xs: 6, md: 8 },
          }}
        >
          <Typography
            component="h2"
            sx={{
              color: "#FFFFFF",
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.1,
              fontSize: { xs: "2.05rem", sm: "2.55rem", md: "3.1rem" },
              mb: 2,
            }}
          >
            AI Solutions for the{" "}
            <Box
              component="span"
              sx={{
                background:
                  "linear-gradient(90deg, #60A5FA 0%, #A78BFA 55%, #22D3EE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Next Era of Business
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "#CBD5E1",
              fontSize: { xs: "1rem", md: "1.1rem" },
              lineHeight: 1.75,
            }}
          >
            Bringing together cutting-edge AI technologies to create
            intelligent, scalable and future-ready business solutions
          </Typography>
        </Box>

        {/* 5-Card Even Single Row on Desktop */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(5, 1fr)",
            },
            gap: { xs: 1.8, md: 2.2 },
            alignItems: "stretch",
          }}
        >
          {solutionCards.map((card, index) => (
            <SolutionCard3D
              key={card.id}
              card={card}
              index={index}
              expanded={activeId === card.id}
              onToggle={() =>
                setActiveId((prev) => (prev === card.id ? null : card.id))
              }
              onClose={() => setActiveId(null)}
            />
          ))}
        </Box>

        {/* View All CTA */}
        <Box sx={{ textAlign: "center", mt: { xs: 6, md: 7 } }}>
          <Button
            component={RouterLink}
            to="/ai-solutions"
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            sx={{
              color: "#FFFFFF",
              fontWeight: 700,
              px: 3.5,
              py: 1.4,
              background:
                "linear-gradient(90deg, #06B6D4 0%, #2563EB 52%, #7C3AED 100%)",
              boxShadow: "0 12px 32px rgba(6,182,212,0.34)",
              transition: "transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease",
              "&:hover": {
                background:
                  "linear-gradient(90deg, #0891B2 0%, #1D4ED8 52%, #6D28D9 100%)",
                transform: "translateY(-2px)",
                boxShadow: "0 16px 38px rgba(37,99,235,0.45)",
                filter: "brightness(1.06)",
              },
            }}
          >
            View All AI Capabilities
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default SolutionsSection;
