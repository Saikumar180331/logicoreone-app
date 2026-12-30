import { Box, Button, Card, CardContent, Chip, Container, Typography } from "@mui/material";
import { motion } from "framer-motion";
import { Link as RouterLink } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import SeoHead from "../../components/common/SeoHead";
import { projectDetailsList } from "../../data/projectDetails";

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

function ProjectsHero() {
  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        minHeight: { xs: 470, sm: 530, md: 590, lg: 640 },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "#020816",
        pt: { xs: 10, md: 8 },
        pb: { xs: 8, md: 8 },
      }}
    >
      {/* Static full-bleed background image (no zoom or parallax motion) */}
      <Box
        component="img"
        src={`${import.meta.env.BASE_URL}images/projects-hero-wall.jpg`}
        alt=""
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: { xs: "72% center", md: "center center" },
          display: "block",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Dark left readability scrim keeping the right-side command displays bright & sharp */}
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background: {
            xs: "linear-gradient(180deg, rgba(2,8,20,0.82) 0%, rgba(2,8,20,0.68) 55%, rgba(2,8,20,0.88) 100%)",
            md: "linear-gradient(90deg, rgba(2,8,20,0.88) 0%, rgba(2,8,20,0.72) 32%, rgba(2,8,20,0.22) 52%, rgba(2,8,20,0.04) 68%, transparent 100%)",
          },
        }}
      />

      {/* Left-aligned Hero Content */}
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
            PROJECTS &amp; INNOVATIONS
          </Typography>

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
              custom={0.2}
              sx={{ display: "block" }}
            >
              Turning AI Innovation
            </Box>
            <Box
              component={motion.span}
              variants={heroReveal}
              custom={0.38}
              sx={{
                display: "block",
                background:
                  "linear-gradient(90deg, #60A5FA 0%, #A78BFA 52%, #22D3EE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 6px 22px rgba(37,99,235,0.28))",
              }}
            >
              Into Real-World Solutions
            </Box>
          </Typography>

          <Typography
            component={motion.p}
            variants={heroReveal}
            custom={0.56}
            sx={{
              color: "#CBD5E1",
              fontSize: { xs: "0.98rem", md: "1.06rem" },
              lineHeight: 1.78,
              maxWidth: 540,
              textShadow: "0 4px 16px rgba(2,6,23,0.55)",
            }}
          >
            Explore how LogicoreOne brings ideas to life through intelligent
            applications, autonomous AI agents, advanced analytics, intelligent
            automation and modern software solutions.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

const MotionCard = motion.create(Card);

function ProjectsPage() {
  return (
    <Box>
      <SeoHead
        title="Projects & Case Studies"
        description="See how LogicoreOne applies AI, RAG, intelligent document processing, support agents, analytics, and automation to real business challenges."
        path="/projects"
      />
      {/* =========================
          PROJECTS HERO
      ========================== */}
      <ProjectsHero />

      <Box
        sx={{
          position: "relative",
          py: { xs: 8, md: 12 },
          backgroundImage: `
            linear-gradient(
              135deg,
              rgba(2, 6, 23, 0.96),
              rgba(30, 27, 75, 0.92),
              rgba(15, 23, 42, 0.96)
            ),
            url("${import.meta.env.BASE_URL}images/projects-capabilities-bg.jpg")
          `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          overflow: "hidden",
        }}
      >
        {/* Background glow */}
        <Box
          sx={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(124,58,237,0.18), transparent 70%)",
            top: -150,
            right: -100,
            pointerEvents: "none",
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(34,211,238,0.12), transparent 70%)",
            bottom: -180,
            left: -120,
            pointerEvents: "none",
          }}
        />

        <Container
          maxWidth="xl"
          sx={{
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Section heading */}
          <Box
            component={motion.div}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            sx={{
              textAlign: "center",
              maxWidth: 860,
              mx: "auto",
              mb: { xs: 6, md: 8 },
            }}
          >
            <Typography
              component={motion.p}
              variants={heroReveal}
              custom={0}
              sx={{
                color: "#38BDF8",
                fontSize: { xs: "0.78rem", md: "0.86rem" },
                fontWeight: 800,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                mb: 1.6,
              }}
            >
              OUR PROJECT PORTFOLIO
            </Typography>

            <Typography
              component="h2"
              sx={{
                color: "#FFFFFF",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                fontSize: {
                  xs: "2.25rem",
                  sm: "2.9rem",
                  md: "3.55rem",
                },
                lineHeight: 1.12,
                mb: 2.2,
              }}
            >
              <Box
                component={motion.span}
                variants={heroReveal}
                custom={0.14}
                sx={{ display: "block" }}
              >
                From Innovative Ideas
              </Box>
              <Box
                component={motion.span}
                variants={heroReveal}
                custom={0.3}
                sx={{
                  display: "block",
                  background:
                    "linear-gradient(90deg, #60A5FA 0%, #A78BFA 52%, #22D3EE 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                to Intelligent Applications
              </Box>
            </Typography>

            <Typography
              component={motion.p}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: 0.48, ease: HERO_EASE }}
              sx={{
                color: "rgba(226,232,240,0.86)",
                fontSize: {
                  xs: "1rem",
                  md: "1.08rem",
                },
                lineHeight: 1.8,
                maxWidth: 760,
                mx: "auto",
              }}
            >
              Explore how LogicoreOne transforms innovative ideas into
              AI-powered applications, intelligent automation systems,
              data-driven platforms and modern software solutions.
            </Typography>
          </Box>

          {/* Project cards */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, 1fr)",
                lg: "repeat(3, 1fr)",
              },
              gap: { xs: 3, md: 3.5 },
            }}
          >
            {projectDetailsList.map((project, index) => (
              <MotionCard
                key={project.slug}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -8,
                  transition: {
                    duration: 0.25,
                  },
                }}
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "28px",
                  background: "rgba(15, 23, 42, 0.78)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                  border: "1px solid rgba(56, 189, 248, 0.36)",
                  boxShadow: "0 20px 60px rgba(2, 6, 23, 0.36)",
                  transition:
                    "border-color 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    borderColor: "rgba(56, 189, 248, 0.75)",
                    boxShadow: `0 24px 70px ${project.glow}`,
                  },
                  "&:hover .project-preview-img": {
                    transform: "scale(1.04)",
                  },
                }}
              >
                {/* Top 16:9 Preview Image */}
                <Box
                  sx={{
                    position: "relative",
                    width: "100%",
                    aspectRatio: "16 / 9",
                    overflow: "hidden",
                    backgroundColor: "#040D1F",
                    borderBottom: "1px solid rgba(56,189,248,0.22)",
                  }}
                >
                  <Box
                    component="img"
                    className="project-preview-img"
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition:
                        "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  />
                </Box>

                <CardContent
                  sx={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    p: { xs: 3, sm: 3.4, md: 3.8 },
                    "&:last-child": { pb: { xs: 3, sm: 3.4, md: 3.8 } },
                  }}
                >
                  {/* Category Tags */}
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 1,
                      mb: 2,
                    }}
                  >
                    {project.categories.map((tag) => (
                      <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{
                          color: "#E0F2FE",
                          fontWeight: 700,
                          fontSize: "0.74rem",
                          letterSpacing: "0.02em",
                          backgroundColor: "rgba(56,189,248,0.16)",
                          border: "1px solid rgba(56,189,248,0.34)",
                        }}
                      />
                    ))}
                  </Box>

                  {/* Project Title */}
                  <Typography
                    variant="h4"
                    sx={{
                      color: "#FFFFFF",
                      fontWeight: 800,
                      fontSize: { xs: "1.35rem", md: "1.52rem" },
                      lineHeight: 1.28,
                      mb: 1.6,
                    }}
                  >
                    {project.title}
                  </Typography>

                  {/* Short Description */}
                  <Typography
                    sx={{
                      color: "rgba(226,232,240,0.86)",
                      lineHeight: 1.72,
                      fontSize: "0.96rem",
                      mb: 3,
                    }}
                  >
                    {project.shortDescription}
                  </Typography>

                  {/* View Project Details CTA */}
                  <Box sx={{ mt: "auto" }}>
                    <Button
                      component={RouterLink}
                      to={`/projects/${project.slug}`}
                      variant="contained"
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        px: 2.8,
                        py: 1.2,
                        borderRadius: "999px",
                        fontWeight: 700,
                        fontSize: "0.92rem",
                        textTransform: "none",
                        color: "#FFFFFF",
                        background:
                          "linear-gradient(90deg, #2563EB 0%, #7C3AED 55%, #06B6D4 100%)",
                        boxShadow: "0 10px 26px rgba(37,99,235,0.35)",
                        transition:
                          "transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          filter: "brightness(1.08)",
                          boxShadow:
                            "0 14px 34px rgba(56,189,248,0.45)",
                        },
                      }}
                    >
                      View Project Details
                    </Button>
                  </Box>
                </CardContent>
              </MotionCard>
            ))}
          </Box>
        </Container>
      </Box>

      {/* =========================
          PROJECTS FINAL CTA
      ========================== */}
      <Box
        component="section"
        sx={{
          position: "relative",
          py: { xs: 7, md: 10 },
          background:
            "linear-gradient(180deg, #060D21 0%, #040917 50%, #030712 100%)",
          borderTop: "1px solid rgba(56,189,248,0.14)",
          overflow: "hidden",
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Box
            component={motion.div}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            sx={{
              position: "relative",
              overflow: "hidden",
              textAlign: "center",
              px: { xs: 3, sm: 6, md: 8 },
              py: { xs: 5.5, sm: 7, md: 8 },
              borderRadius: "28px",
              background:
                "radial-gradient(ellipse 65% 60% at 50% 0%, rgba(59,130,246,0.18), transparent 65%), radial-gradient(ellipse 55% 55% at 85% 100%, rgba(124,58,237,0.16), transparent 62%), linear-gradient(135deg, #071128 0%, #0B1433 50%, #061026 100%)",
              border: "1px solid rgba(96,165,250,0.28)",
              boxShadow:
                "0 24px 64px rgba(2,6,23,0.55), 0 0 42px rgba(37,99,235,0.14)",
            }}
          >
            <Typography
              component={motion.h2}
              variants={heroReveal}
              custom={0.05}
              sx={{
                color: "#FFFFFF",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                lineHeight: 1.2,
                fontSize: { xs: "1.9rem", sm: "2.35rem", md: "2.75rem" },
                mb: 1.2,
              }}
            >
              Have a Project in Mind?
            </Typography>

            <Typography
              component={motion.h2}
              variants={heroReveal}
              custom={0.25}
              sx={{
                fontWeight: 800,
                letterSpacing: "-0.025em",
                lineHeight: 1.2,
                fontSize: { xs: "1.9rem", sm: "2.35rem", md: "2.75rem" },
                mb: 2.6,
                background:
                  "linear-gradient(90deg, #60A5FA 0%, #818CF8 50%, #22D3EE 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Let&apos;s Build It Together.
            </Typography>

            <Typography
              component={motion.p}
              variants={heroReveal}
              custom={0.45}
              sx={{
                color: "rgba(226,232,240,0.88)",
                fontSize: { xs: "1rem", sm: "1.08rem", md: "1.14rem" },
                lineHeight: 1.75,
                maxWidth: 720,
                mx: "auto",
                mb: 4,
              }}
            >
              Partner with LogicoreOne to turn your ideas into intelligent,
              scalable and future-ready technology solutions.
            </Typography>

            <Box component={motion.div} variants={heroReveal} custom={0.65}>
              <Button
                component={RouterLink}
                to="/contact"
                variant="contained"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  px: { xs: 3.4, sm: 4 },
                  py: 1.5,
                  borderRadius: "14px",
                  fontWeight: 700,
                  fontSize: { xs: "0.98rem", sm: "1.04rem" },
                  textTransform: "none",
                  color: "#FFFFFF",
                  background:
                    "linear-gradient(90deg, #2563EB 0%, #3B82F6 100%)",
                  boxShadow: "0 12px 30px rgba(37,99,235,0.42)",
                  transition:
                    "transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    filter: "brightness(1.08)",
                    boxShadow: "0 16px 38px rgba(59,130,246,0.58)",
                  },
                }}
              >
                Discuss Your Project
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export default ProjectsPage;