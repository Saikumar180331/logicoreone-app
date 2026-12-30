import { useState } from "react";
import {
  Box,
  Chip,
  Container,
  Typography,
} from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import AccountTreeRoundedIcon from "@mui/icons-material/AccountTreeRounded";
import CampaignRoundedIcon from "@mui/icons-material/CampaignRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import SupportAgentRoundedIcon from "@mui/icons-material/SupportAgentRounded";
import DnsRoundedIcon from "@mui/icons-material/DnsRounded";
import { motion } from "framer-motion";

import { COMPANY_NAME } from "../../utils/constants";

interface BusinessFunctionCardData {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  icon: React.ReactNode;
  accent: string;
  panelBg: string;
  imageTint: string;
  borderGradient: string;
  glow: string;
  badgeBg: string;
  chipBg: string;
  chipColor: string;
  zoomDuration: number;
  zoomDelay: number;
}

const businessFunctions: BusinessFunctionCardData[] = [
  {
    id: "business-operations",
    title: "Business Operations",
    description:
      "Optimize workflows, automate complex processes and enhance operational efficiency.",
    highlights: ["Workflow Orchestration", "Process Automation", "Efficiency"],
    image: `${import.meta.env.BASE_URL}images/business-functions/business-operations.jpg`,
    icon: <AccountTreeRoundedIcon sx={{ fontSize: 25 }} />,
    accent: "#60A5FA",
    panelBg: "linear-gradient(135deg, rgba(12,35,76,0.86) 0%, rgba(6,19,46,0.93) 100%)",
    imageTint: "rgba(37,99,235,0.20)",
    borderGradient: "linear-gradient(135deg, #38BDF8 0%, #2563EB 55%, #60A5FA 100%)",
    glow: "rgba(37, 99, 235, 0.38)",
    badgeBg: "linear-gradient(145deg, #38BDF8 0%, #2563EB 60%, #1E3A8A 100%)",
    chipBg: "rgba(59, 130, 246, 0.24)",
    chipColor: "#DBEAFE",
    zoomDuration: 16,
    zoomDelay: 0,
  },
  {
    id: "sales-marketing",
    title: "Sales & Marketing",
    description:
      "Personalize customer engagement, uncover market insights and accelerate business growth.",
    highlights: ["Personalization", "Market Insights", "Lead Intelligence"],
    image: `${import.meta.env.BASE_URL}images/business-functions/sales-marketing.jpg`,
    icon: <CampaignRoundedIcon sx={{ fontSize: 25 }} />,
    accent: "#C084FC",
    panelBg: "linear-gradient(135deg, rgba(46,16,96,0.86) 0%, rgba(24,10,54,0.93) 100%)",
    imageTint: "rgba(124,58,237,0.22)",
    borderGradient: "linear-gradient(135deg, #A855F7 0%, #7C3AED 55%, #E879F9 100%)",
    glow: "rgba(139, 92, 246, 0.40)",
    badgeBg: "linear-gradient(145deg, #A855F7 0%, #6D28D9 60%, #4C1D95 100%)",
    chipBg: "rgba(168, 85, 247, 0.24)",
    chipColor: "#E9D5FF",
    zoomDuration: 15.5,
    zoomDelay: -5,
  },
  {
    id: "human-resources",
    title: "Human Resources",
    description:
      "Streamline workforce processes, automate administrative tasks and enhance employee experiences.",
    highlights: ["HR Assistants", "Policy Search", "Onboarding"],
    image: `${import.meta.env.BASE_URL}images/business-functions/human-resources.jpg`,
    icon: <GroupsRoundedIcon sx={{ fontSize: 25 }} />,
    accent: "#818CF8",
    panelBg: "linear-gradient(135deg, rgba(28,32,88,0.86) 0%, rgba(15,18,52,0.93) 100%)",
    imageTint: "rgba(79,70,229,0.20)",
    borderGradient: "linear-gradient(135deg, #818CF8 0%, #4F46E5 55%, #38BDF8 100%)",
    glow: "rgba(99, 102, 241, 0.38)",
    badgeBg: "linear-gradient(145deg, #818CF8 0%, #4F46E5 60%, #312E81 100%)",
    chipBg: "rgba(99, 102, 241, 0.24)",
    chipColor: "#E0E7FF",
    zoomDuration: 18,
    zoomDelay: -2,
  },
  {
    id: "customer-experience",
    title: "Customer Experience",
    description:
      "Deliver intelligent, personalized and responsive customer interactions through AI-powered assistants.",
    highlights: ["AI Assistants", "24/7 Support", "Smart Routing"],
    image: `${import.meta.env.BASE_URL}images/business-functions/customer-experience.jpg`,
    icon: <SupportAgentRoundedIcon sx={{ fontSize: 25 }} />,
    accent: "#22D3EE",
    panelBg: "linear-gradient(135deg, rgba(8,52,72,0.86) 0%, rgba(4,26,38,0.93) 100%)",
    imageTint: "rgba(6,182,212,0.18)",
    borderGradient: "linear-gradient(135deg, #22D3EE 0%, #0891B2 55%, #2DD4BF 100%)",
    glow: "rgba(6, 182, 212, 0.40)",
    badgeBg: "linear-gradient(145deg, #22D3EE 0%, #0891B2 60%, #164E63 100%)",
    chipBg: "rgba(6, 182, 212, 0.24)",
    chipColor: "#CFFAFE",
    zoomDuration: 16.5,
    zoomDelay: -4,
  },
  {
    id: "it-digital-ops",
    title: "IT & Digital Operations",
    description:
      "Automate IT workflows, integrate intelligent systems and accelerate digital transformation.",
    highlights: ["API Integration", "Cloud AI", "Smart Ops"],
    image: `${import.meta.env.BASE_URL}images/business-functions/it-digital-ops.jpg`,
    icon: <DnsRoundedIcon sx={{ fontSize: 25 }} />,
    accent: "#FBBF24",
    panelBg: "linear-gradient(135deg, rgba(64,34,10,0.86) 0%, rgba(30,18,6,0.93) 100%)",
    imageTint: "rgba(245,158,11,0.16)",
    borderGradient: "linear-gradient(135deg, #FBBF24 0%, #EA580C 55%, #F59E0B 100%)",
    glow: "rgba(245, 158, 11, 0.36)",
    badgeBg: "linear-gradient(145deg, #FBBF24 0%, #D97706 60%, #78350F 100%)",
    chipBg: "rgba(245, 158, 11, 0.24)",
    chipColor: "#FEF3C7",
    zoomDuration: 17.5,
    zoomDelay: -6,
  },
];

interface FunctionCardProps {
  card: BusinessFunctionCardData;
  index: number;
  expanded: boolean;
  onToggle: () => void;
  onClose: () => void;
}

function BusinessFunctionCard3D({
  card,
  index,
  expanded,
  onToggle,
  onClose,
}: FunctionCardProps) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 50, py: 50 });

  const isActive = hovered || expanded;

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
          background: isActive ? card.borderGradient : "rgba(148,163,184,0.24)",
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${isActive ? -6 : 0}px)`,
          boxShadow: isActive
            ? `0 26px 58px -12px ${card.glow}, 0 12px 26px rgba(2,6,23,0.40)`
            : "0 18px 40px rgba(2,6,23,0.18)",
          transition:
            "transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.35s ease, background 0.35s ease",
          "&:focus-visible": {
            background: card.borderGradient,
            boxShadow: `0 0 0 3px ${card.glow}, 0 22px 50px rgba(2,6,23,0.35)`,
          },
          "@media (prefers-reduced-motion: reduce)": {
            transform: "none",
          },
        }}
      >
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
          {/* Animated breathing business background image */}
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
              objectPosition: "center 28%",
              zIndex: 0,
              willChange: "transform",
              "@keyframes lco-bf-zoom": {
                "0%, 100%": { transform: "scale(1.0) translate3d(0, 0, 0)" },
                "50%": { transform: "scale(1.09) translate3d(-1%, -1%, 0)" },
              },
              animation: `lco-bf-zoom ${card.zoomDuration}s ease-in-out ${card.zoomDelay}s infinite`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          />

          {/* Complementary color tint + contrast vignette */}
          <Box
            aria-hidden="true"
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 1,
              pointerEvents: "none",
              background: `linear-gradient(180deg, ${card.imageTint} 0%, rgba(2,6,23,0.18) 42%, rgba(2,6,23,0.82) 100%)`,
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
              background: `radial-gradient(280px circle at ${tilt.px}% ${tilt.py}%, ${card.glow}, transparent 68%)`,
            }}
          />

          {/* Floating & rotating 3D business function symbol */}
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
              boxShadow: `0 12px 26px ${card.glow}, inset 0 2px 4px rgba(255,255,255,0.34), inset 0 -4px 8px rgba(0,0,0,0.34)`,
              "@keyframes lco-bf-float": {
                "0%, 100%": { transform: "translateY(0px) rotateY(-8deg) rotateZ(-2deg)" },
                "50%": { transform: "translateY(-5px) rotateY(10deg) rotateZ(2deg)" },
              },
              animation: `lco-bf-float ${5.6 + index * 0.35}s ease-in-out infinite`,
              "@media (prefers-reduced-motion: reduce)": {
                animation: "none",
              },
            }}
          >
            {card.icon}
          </Box>

          {/* Bottom colored frosted glass content panel */}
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
              boxShadow: "0 12px 32px rgba(2,6,23,0.32)",
              transition: "border-color 0.3s ease",
              ...(isActive && {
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
                color: "rgba(241,245,249,0.90)",
                fontSize: { xs: "0.78rem", lg: "0.72rem", xl: "0.76rem" },
                lineHeight: 1.42,
                overflowWrap: "break-word",
              }}
            >
              {card.description}
            </Typography>

            {/* Capability chips smoothly revealed on hover / tap / keyboard focus */}
            <Box
              sx={{
                display: "grid",
                gridTemplateRows: isActive ? "1fr" : "0fr",
                opacity: isActive ? 1 : 0,
                transition:
                  "grid-template-rows 0.32s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease",
              }}
            >
              <Box sx={{ overflow: "hidden" }}>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 0.75,
                    mt: 1.5,
                    pt: 1.25,
                    borderTop: "1px solid rgba(255,255,255,0.14)",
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

function BusinessFunctionsSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 8, md: 11 },
        overflowX: "clip",
        overflowY: "hidden",
        background:
          "radial-gradient(ellipse 58% 48% at 78% 18%, rgba(6,182,212,0.14), transparent 62%), radial-gradient(ellipse 55% 48% at 18% 82%, rgba(124,58,237,0.12), transparent 65%), linear-gradient(180deg, #000000 0%, #05070D 52%, #000000 100%)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
        {/* Centered Heading & Description */}
        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          sx={{
            textAlign: "center",
            maxWidth: 780,
            mx: "auto",
            mb: { xs: 5, md: 6.5 },
          }}
        >
          <Chip
            icon={<AutoAwesomeIcon />}
            label="Enterprise AI Adoption"
            sx={{
              mb: 2.2,
              fontWeight: 700,
              color: "#22D3EE",
              backgroundColor: "rgba(34,211,238,0.12)",
              border: "1px solid rgba(34,211,238,0.28)",
              "& .MuiChip-icon": {
                color: "#22D3EE",
              },
            }}
          />

          <Typography
            component="h2"
            sx={{
              color: "#FFFFFF",
              fontWeight: 800,
              letterSpacing: "-0.035em",
              lineHeight: 1.1,
              fontSize: { xs: "2.1rem", sm: "2.65rem", md: "3.2rem" },
              mb: 2,
            }}
          >
            AI Solutions Across{" "}
            <Box
              component="span"
              sx={{
                background:
                  "linear-gradient(90deg, #60A5FA 0%, #A78BFA 55%, #22D3EE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Business Functions
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "#CBD5E1",
              fontSize: { xs: "1rem", md: "1.08rem" },
              lineHeight: 1.75,
              maxWidth: 680,
              mx: "auto",
            }}
          >
            {COMPANY_NAME} brings intelligent AI solutions across business
            functions to optimize operations, enhance decision-making, improve
            customer experiences and accelerate enterprise growth.
          </Typography>
        </Box>

        {/* 5 Business Function Cards — Even Single Row on Desktop */}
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
          {businessFunctions.map((card, index) => (
            <BusinessFunctionCard3D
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
      </Container>
    </Box>
  );
}

export default BusinessFunctionsSection;
