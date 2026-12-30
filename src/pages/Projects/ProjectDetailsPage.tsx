import { Box, Button, Chip, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { Link as RouterLink, Navigate, useParams } from "react-router-dom";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import HubOutlinedIcon from "@mui/icons-material/HubOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import MonitoringOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import RuleOutlinedIcon from "@mui/icons-material/RuleOutlined";
import ChatOutlinedIcon from "@mui/icons-material/ChatOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import DocumentScannerOutlinedIcon from "@mui/icons-material/DocumentScannerOutlined";
import StorageOutlinedIcon from "@mui/icons-material/StorageOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import PolicyOutlinedIcon from "@mui/icons-material/PolicyOutlined";
import AssessmentOutlinedIcon from "@mui/icons-material/AssessmentOutlined";
import MonetizationOnOutlinedIcon from "@mui/icons-material/MonetizationOnOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import CloudOutlinedIcon from "@mui/icons-material/CloudOutlined";
import SyncOutlinedIcon from "@mui/icons-material/SyncOutlined";
import ApiOutlinedIcon from "@mui/icons-material/ApiOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined";

import SeoHead from "../../components/common/SeoHead";
import { getProjectBySlug, type ProjectFeature } from "../../data/projectDetails";

const EASE = [0.22, 1, 0.36, 1] as const;

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: EASE },
  }),
};

function renderFeatureIcon(icon: ProjectFeature["icon"]) {
  switch (icon) {
    case "workflow":
      return <AutoAwesomeOutlinedIcon sx={{ fontSize: 24 }} />;
    case "task":
      return <TaskAltOutlinedIcon sx={{ fontSize: 24 }} />;
    case "integration":
      return <HubOutlinedIcon sx={{ fontSize: 24 }} />;
    case "orchestration":
      return <AccountTreeOutlinedIcon sx={{ fontSize: 24 }} />;
    case "approval":
      return <NotificationsActiveOutlinedIcon sx={{ fontSize: 24 }} />;
    case "monitoring":
      return <MonitoringOutlinedIcon sx={{ fontSize: 24 }} />;
    case "decision":
      return <PsychologyOutlinedIcon sx={{ fontSize: 24 }} />;
    case "rules":
      return <RuleOutlinedIcon sx={{ fontSize: 24 }} />;
    case "chat":
      return <ChatOutlinedIcon sx={{ fontSize: 24 }} />;
    case "knowledge":
      return <MenuBookOutlinedIcon sx={{ fontSize: 24 }} />;
    case "support":
      return <SupportAgentOutlinedIcon sx={{ fontSize: 24 }} />;
    case "clock":
      return <AccessTimeOutlinedIcon sx={{ fontSize: 24 }} />;
    case "document":
      return <DescriptionOutlinedIcon sx={{ fontSize: 24 }} />;
    case "scan":
      return <DocumentScannerOutlinedIcon sx={{ fontSize: 24 }} />;
    case "data":
      return <StorageOutlinedIcon sx={{ fontSize: 24 }} />;
    case "people":
      return <GroupsOutlinedIcon sx={{ fontSize: 24 }} />;
    case "policy":
      return <PolicyOutlinedIcon sx={{ fontSize: 24 }} />;
    case "chart":
      return <AssessmentOutlinedIcon sx={{ fontSize: 24 }} />;
    case "revenue":
      return <MonetizationOnOutlinedIcon sx={{ fontSize: 24 }} />;
    case "region":
      return <PublicOutlinedIcon sx={{ fontSize: 24 }} />;
    case "product":
      return <Inventory2OutlinedIcon sx={{ fontSize: 24 }} />;
    case "trend":
      return <TrendingUpOutlinedIcon sx={{ fontSize: 24 }} />;
    case "cloud":
      return <CloudOutlinedIcon sx={{ fontSize: 24 }} />;
    case "sync":
      return <SyncOutlinedIcon sx={{ fontSize: 24 }} />;
    case "api":
      return <ApiOutlinedIcon sx={{ fontSize: 24 }} />;
  }
}

const FEATURE_ACCENTS = [
  "#38BDF8",
  "#A78BFA",
  "#22D3EE",
  "#34D399",
  "#FBBF24",
  "#60A5FA",
  "#F472B6",
  "#818CF8",
];

function ProjectDetailsPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(ellipse 65% 42% at 88% 10%, rgba(37,99,235,0.24), transparent 62%), radial-gradient(ellipse 60% 48% at 10% 24%, rgba(124,58,237,0.28), transparent 62%), radial-gradient(ellipse 55% 42% at 85% 58%, rgba(6,182,212,0.14), transparent 60%), radial-gradient(ellipse 65% 48% at 20% 86%, rgba(109,40,217,0.24), transparent 62%), linear-gradient(180deg, #04091E 0%, #0C0A2E 38%, #07102C 72%, #05091F 100%)",
        color: "#F8FAFC",
      }}
    >
      <SeoHead
        title={`${project.title} | Projects`}
        description={project.shortDescription}
        path={`/projects/${project.slug}`}
      />

      {/* =========================================
          PROJECT HERO
      ========================================== */}
      <Box
        component="section"
        sx={{
          position: "relative",
          overflow: "hidden",
          pt: { xs: 4, md: 5 },
          pb: { xs: 3, md: 4 },
          background: "transparent",
        }}
      >
        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
          <Button
            component={RouterLink}
            to="/projects"
            startIcon={<ArrowBackIcon />}
            sx={{
              color: "#CBD5E1",
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              mb: 1.5,
              px: 1.5,
              borderRadius: "999px",
              "&:hover": {
                color: "#FFFFFF",
                backgroundColor: "rgba(255,255,255,0.08)",
              },
            }}
          >
            Back to Projects
          </Button>

          <Box
            component={motion.div}
            initial="hidden"
            animate="visible"
            sx={{
              textAlign: "center",
              maxWidth: 820,
              mx: "auto",
              py: 0,
            }}
          >
            <Box
              component={motion.div}
              variants={reveal}
              custom={0.05}
              sx={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 1.2,
                mb: 1.8,
              }}
            >
              {project.categories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  sx={{
                    color: "#E0F2FE",
                    fontWeight: 700,
                    fontSize: "0.8rem",
                    letterSpacing: "0.03em",
                    backgroundColor: "rgba(56,189,248,0.16)",
                    border: "1px solid rgba(56,189,248,0.38)",
                  }}
                />
              ))}
            </Box>

            <Typography
              component={motion.h1}
              variants={reveal}
              custom={0.18}
              sx={{
                color: "#FFFFFF",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                fontSize: { xs: "2.3rem", sm: "3rem", md: "3.6rem" },
                mb: 1.6,
              }}
            >
              {project.title}
            </Typography>

            <Typography
              component={motion.p}
              variants={reveal}
              custom={0.32}
              sx={{
                color: "#CBD5E1",
                fontSize: { xs: "1.02rem", md: "1.14rem" },
                lineHeight: 1.78,
                maxWidth: 680,
                mx: "auto",
              }}
            >
              {project.shortDescription}
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* =========================================
          OVERVIEW / CHALLENGE / SOLUTION
      ========================================== */}
      <Box
        component="section"
        sx={{
          pt: { xs: 3, md: 4 },
          pb: { xs: 6, md: 8 },
          backgroundColor: "transparent",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: { xs: 3, md: 3.5 },
            }}
          >
            {[
              {
                label: "Project Overview",
                text: project.overview,
                icon: <InfoOutlinedIcon sx={{ fontSize: 26 }} />,
                color: "#60A5FA",
                bg: "rgba(59,130,246,0.14)",
                border: "rgba(96,165,250,0.40)",
                glow: "rgba(59,130,246,0.22)",
              },
              {
                label: "Business Challenge",
                text: project.challenge,
                icon: <WarningAmberOutlinedIcon sx={{ fontSize: 26 }} />,
                color: "#C084FC",
                bg: "rgba(139,92,246,0.15)",
                border: "rgba(192,132,252,0.42)",
                glow: "rgba(139,92,246,0.24)",
              },
              {
                label: "Our Solution",
                text: project.solution,
                icon: <LightbulbOutlinedIcon sx={{ fontSize: 26 }} />,
                color: "#22D3EE",
                bg: "rgba(6,182,212,0.14)",
                border: "rgba(34,211,238,0.40)",
                glow: "rgba(6,182,212,0.22)",
              },
            ].map((block, index) => (
              <Box
                key={block.label}
                component={motion.div}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={index * 0.1}
                sx={{
                  p: { xs: 3, md: 3.6 },
                  borderRadius: "20px",
                  backgroundColor: "rgba(15, 21, 52, 0.72)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: `1.5px solid ${block.border}`,
                  boxShadow: "0 16px 40px rgba(2,6,23,0.42)",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: `0 20px 46px ${block.glow}`,
                  },
                }}
              >
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 48,
                    height: 48,
                    borderRadius: "13px",
                    color: block.color,
                    backgroundColor: block.bg,
                    border: `1px solid ${block.border}`,
                    mb: 2.2,
                  }}
                >
                  {block.icon}
                </Box>
                <Typography
                  component="h2"
                  sx={{
                    color: "#FFFFFF",
                    fontWeight: 800,
                    fontSize: "1.22rem",
                    mb: 1.4,
                  }}
                >
                  {block.label}
                </Typography>
                <Typography
                  sx={{
                    color: "#CBD5E1",
                    lineHeight: 1.75,
                    fontSize: "0.97rem",
                  }}
                >
                  {block.text}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* =========================================
          KEY FEATURES
      ========================================== */}
      <Box
        component="section"
        sx={{
          py: { xs: 7, md: 10 },
          backgroundColor: "transparent",
          borderTop: "1px solid rgba(167,139,250,0.16)",
          borderBottom: "1px solid rgba(167,139,250,0.16)",
        }}
      >
        <Container maxWidth="lg">
          <Box
            component={motion.div}
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            sx={{ textAlign: "center", maxWidth: 720, mx: "auto", mb: 6 }}
          >
            <Typography
              sx={{
                color: "#38BDF8",
                fontWeight: 800,
                fontSize: "0.82rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                mb: 1.2,
              }}
            >
              Capabilities
            </Typography>
            <Typography
              component="h2"
              sx={{
                color: "#FFFFFF",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                fontSize: { xs: "1.95rem", sm: "2.4rem", md: "2.8rem" },
              }}
            >
              Key Features
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              },
              gap: { xs: 2.5, md: 3 },
            }}
          >
            {project.features.map((feature, idx) => {
              const accent = FEATURE_ACCENTS[idx % FEATURE_ACCENTS.length];
              return (
                <Box
                  key={feature.title}
                  component={motion.div}
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  custom={idx * 0.05}
                  sx={{
                    p: 3,
                    borderRadius: "18px",
                    backgroundColor: "rgba(15, 21, 52, 0.68)",
                    backdropFilter: "blur(14px)",
                    WebkitBackdropFilter: "blur(14px)",
                    border: `1.5px solid ${accent}66`,
                    boxShadow: `0 10px 28px rgba(2,6,23,0.35), 0 0 18px ${accent}14`,
                    transition:
                      "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      borderColor: accent,
                      boxShadow: `0 16px 36px rgba(2,6,23,0.48), 0 0 24px ${accent}33`,
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: accent,
                      backgroundColor: "rgba(255,255,255,0.07)",
                      border: `1px solid ${accent}44`,
                      mb: 2,
                    }}
                  >
                    {renderFeatureIcon(feature.icon)}
                  </Box>
                  <Typography
                    component="h3"
                    sx={{
                      color: "#FFFFFF",
                      fontWeight: 700,
                      fontSize: "1.02rem",
                      mb: 0.8,
                      lineHeight: 1.35,
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: "#CBD5E1",
                      fontSize: "0.9rem",
                      lineHeight: 1.62,
                    }}
                  >
                    {feature.description}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Container>
      </Box>

      {/* =========================================
          TECHNOLOGIES & INTENDED BENEFITS
      ========================================== */}
      <Box
        component="section"
        sx={{ py: { xs: 7, md: 10 }, backgroundColor: "transparent" }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: { xs: 4, md: 5 },
            }}
          >
            {/* Technology Stack Used */}
            <Box
              component={motion.div}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              sx={{
                p: { xs: 3, md: 4 },
                borderRadius: "20px",
                backgroundColor: "rgba(15, 21, 52, 0.72)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1.5px solid rgba(56,189,248,0.34)",
                boxShadow: "0 16px 40px rgba(2,6,23,0.40)",
              }}
            >
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1.4, mb: 2.8 }}
              >
                <CodeOutlinedIcon sx={{ color: "#38BDF8", fontSize: 26 }} />
                <Typography
                  component="h2"
                  sx={{
                    color: "#FFFFFF",
                    fontWeight: 800,
                    fontSize: { xs: "1.35rem", md: "1.55rem" },
                  }}
                >
                  Technology Stack Used
                </Typography>
              </Box>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.2 }}>
                {project.suggestedTechnologies.map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    sx={{
                      fontWeight: 600,
                      fontSize: "0.86rem",
                      py: 2,
                      px: 0.5,
                      borderRadius: "10px",
                      color: "#E0F2FE",
                      backgroundColor: "rgba(56,189,248,0.14)",
                      border: "1px solid rgba(56,189,248,0.36)",
                    }}
                  />
                ))}
              </Box>
            </Box>

            {/* Business Impact & Results */}
            <Box
              component={motion.div}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={0.12}
              sx={{
                p: { xs: 3, md: 4 },
                borderRadius: "20px",
                backgroundColor: "rgba(15, 21, 52, 0.72)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                border: "1.5px solid rgba(167,139,250,0.36)",
                boxShadow: "0 16px 40px rgba(2,6,23,0.40)",
              }}
            >
              <Typography
                component="h2"
                sx={{
                  color: "#FFFFFF",
                  fontWeight: 800,
                  fontSize: { xs: "1.35rem", md: "1.55rem" },
                  mb: project.benefitsNote ? 1.2 : 2.8,
                }}
              >
                {project.benefitsHeading}
              </Typography>
              {project.benefitsNote && (
                <Typography
                  sx={{
                    color: "#CBD5E1",
                    fontSize: "0.92rem",
                    lineHeight: 1.65,
                    mb: 2.8,
                  }}
                >
                  {project.benefitsNote}
                </Typography>
              )}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.4 }}>
                {project.benefits.map((benefit) => (
                  <Box
                    key={benefit}
                    sx={{ display: "flex", alignItems: "center", gap: 1.4 }}
                  >
                    <CheckCircleOutlinedIcon
                      sx={{
                        color: "#34D399",
                        fontSize: 22,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      sx={{
                        color: "#F1F5F9",
                        fontSize: "0.97rem",
                        fontWeight: 500,
                      }}
                    >
                      {benefit}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>

          {/* Bottom Back Link */}
          <Box sx={{ mt: 6, textAlign: "center" }}>
            <Button
              component={RouterLink}
              to="/projects"
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              sx={{
                px: 3.4,
                py: 1.25,
                borderRadius: "999px",
                fontWeight: 700,
                textTransform: "none",
                color: "#E0F2FE",
                borderColor: "rgba(56,189,248,0.45)",
                backgroundColor: "rgba(15,23,52,0.55)",
                "&:hover": {
                  borderColor: "#38BDF8",
                  backgroundColor: "rgba(56,189,248,0.16)",
                },
              }}
            >
              Back to Projects
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export default ProjectDetailsPage;
