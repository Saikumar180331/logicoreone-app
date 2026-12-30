import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Container,
  Link,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { motion } from "framer-motion";

import SeoHead from "../../components/common/SeoHead";
import { submitContactForm } from "../../services/contactService";
import type { ContactFormData } from "../../types/contact";
import {
  COMPANY_ADDRESS,
  COMPANY_EMAIL,
  COMPANY_NAME,
  HAS_BACKEND_API,
} from "../../utils/constants";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+]?[\d\s().-]{7,20}$/;

const INQUIRY_TYPES = [
  "AI Project Development",
  "Technology Services",
  "Project Development",
  "AI Consulting & Strategy",
  "Business Partnership",
  "General Inquiry",
] as const;

const SERVICE_OPTIONS = [
  "AI Application Development",
  "Data Analytics & Engineering",
  "Power BI & Business Intelligence",
  "AI & Business Automation",
  "Software & Web Development",
  "API & System Integration",
  "Cloud & AI Integration",
  "AI Consulting & Strategy",
  "Digital Transformation",
  "Not Sure Yet",
] as const;

function resolveInitialInquiry(
  inquiryParam: string | null,
  sourceParam: string | null
): string {
  const normalized = (inquiryParam ?? "").trim().toLowerCase();
  const inquiryMap: Record<string, string> = {
    "ai-project-development": "AI Project Development",
    "ai-solutions": "AI Project Development",
    "ai-capabilities": "AI Project Development",
    "technology-services": "Technology Services",
    services: "Technology Services",
    "project-development": "Project Development",
    projects: "Project Development",
    "ai-consulting": "AI Consulting & Strategy",
    "ai-consulting-strategy": "AI Consulting & Strategy",
    "business-partnership": "Business Partnership",
    partnership: "Business Partnership",
    "general-inquiry": "General Inquiry",
    general: "General Inquiry",
  };
  if (normalized && inquiryMap[normalized]) {
    return inquiryMap[normalized];
  }
  const source = (sourceParam ?? "").trim().toLowerCase();
  if (source === "services") return "Technology Services";
  if (source === "ai-solutions" || source === "ai-capabilities") {
    return "AI Project Development";
  }
  if (source === "projects") return "Project Development";
  return "";
}

function resolveInitialService(serviceParam: string | null): string {
  if (!serviceParam) return "";
  const normalized = serviceParam.trim().toLowerCase();
  const match = SERVICE_OPTIONS.find(
    (option) =>
      option.toLowerCase() === normalized ||
      option
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") === normalized
  );
  return match ?? "";
}

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
  },
};

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const heroReveal = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, delay, ease: HERO_EASE },
  }),
};

function ContactPage() {
  const [searchParams] = useSearchParams();
  const { hash } = useLocation();

  const [formData, setFormData] = useState<ContactFormData>(() => ({
    name: "",
    email: "",
    company: "",
    phone: "",
    inquiryType: resolveInitialInquiry(
      searchParams.get("inquiry"),
      searchParams.get("source")
    ),
    serviceInterestedIn: resolveInitialService(searchParams.get("service")),
    message: "",
  }));

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormData, string>>
  >({});

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | "info";
    message: string;
    mailtoUrl?: string;
  } | null>(null);

  useEffect(() => {
    if (hash === "#contact-form") {
      const target = document.getElementById("contact-form");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [hash]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    if (fieldErrors[name as keyof ContactFormData]) {
      setFieldErrors((previous) => ({ ...previous, [name]: undefined }));
    }
    if (status) {
      setStatus(null);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed: ContactFormData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
      phone: formData.phone.trim(),
      inquiryType: formData.inquiryType.trim(),
      serviceInterestedIn: formData.serviceInterestedIn.trim(),
      message: formData.message.trim(),
    };

    const errors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!trimmed.name) {
      errors.name = "Please enter your full name.";
    } else if (trimmed.name.length < 2) {
      errors.name = "Full name must be at least 2 characters.";
    }

    if (!trimmed.email) {
      errors.email = "Please enter your email address.";
    } else if (!EMAIL_PATTERN.test(trimmed.email)) {
      errors.email = "Please enter a valid email address.";
    }

    if (trimmed.phone) {
      const digits = trimmed.phone.replace(/\D/g, "");
      if (!PHONE_PATTERN.test(trimmed.phone) || digits.length < 7) {
        errors.phone = "Please enter a valid phone number.";
      }
    }

    if (!trimmed.inquiryType) {
      errors.inquiryType = "Please select an inquiry type.";
    }

    if (!trimmed.message) {
      errors.message = "Please describe your project or requirements.";
    } else if (trimmed.message.length < 10) {
      errors.message =
        "Please provide at least a brief description (10+ characters).";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: "error",
        message: "Please review the highlighted fields and try again.",
      });
      return;
    }

    setFieldErrors({});

    if (!HAS_BACKEND_API) {
      const subject = encodeURIComponent(
        `${trimmed.inquiryType} Inquiry from ${trimmed.name}${trimmed.company ? ` (${trimmed.company})` : ""}`
      );
      const body = encodeURIComponent(
        [
          `Full Name: ${trimmed.name}`,
          `Email Address: ${trimmed.email}`,
          `Company Name: ${trimmed.company || "N/A"}`,
          `Phone Number: ${trimmed.phone || "N/A"}`,
          `Inquiry Type: ${trimmed.inquiryType}`,
          `Service Interested In: ${trimmed.serviceInterestedIn || "N/A"}`,
          "",
          "Requirements / Project Details:",
          trimmed.message,
        ].join("\n")
      );
      const mailtoUrl = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;

      setStatus({
        type: "info",
        message: `Direct form submission is being connected. Please send your inquiry using the email button below or write directly to ${COMPANY_EMAIL}.`,
        mailtoUrl,
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      await submitContactForm(trimmed);
      setStatus({
        type: "success",
        message:
          "Thank you. Your inquiry has been sent and our team will be in touch shortly.",
      });
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        inquiryType: "",
        serviceInterestedIn: "",
        message: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : `Unable to send your inquiry right now. Please email ${COMPANY_EMAIL}.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Contact LogicoreOne to discuss AI, Generative AI, AI Agents, automation, analytics, or custom software projects."
        path="/contact"
      />

      {/* =========================
          CONTACT HERO
      ========================== */}
      <Box
        component="section"
        sx={{
          position: "relative",
          minHeight: { xs: 450, sm: 500, md: 540, lg: 580 },
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          backgroundColor: "#020612",
          py: { xs: 8, md: 10 },
        }}
      >
        {/* Global network world map background with subtle slow zoom */}
        <Box
          component={motion.div}
          aria-hidden="true"
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url("${import.meta.env.BASE_URL}images/contact-hero-collab.jpg")`,
            backgroundSize: "cover",
            backgroundPosition: "right center",
            backgroundRepeat: "no-repeat",
            "@media (prefers-reduced-motion: reduce)": {
              animation: "none",
              transform: "none",
            },
          }}
        />

        {/* Smooth left-side dark gradient overlay for crisp readability */}
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(2,6,18,0.88) 0%, rgba(2,6,18,0.62) 38%, rgba(2,6,18,0.12) 66%, rgba(2,6,18,0.06) 100%), linear-gradient(180deg, rgba(2,6,18,0.34) 0%, rgba(2,6,18,0.04) 48%, rgba(2,6,18,0.48) 100%)",
            pointerEvents: "none",
          }}
        />

        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 2 }}>
          <Box
            component={motion.div}
            initial="hidden"
            animate="visible"
            sx={{
              maxWidth: { xs: "100%", md: 760, lg: 820 },
            }}
          >
            <Typography
              component={motion.p}
              variants={heroReveal}
              custom={0.05}
              sx={{
                color: "#38BDF8",
                fontWeight: 800,
                fontSize: { xs: "0.78rem", sm: "0.86rem" },
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                mb: 2,
              }}
            >
              {`CONTACT ${COMPANY_NAME.toUpperCase()}`}
            </Typography>

            <Typography
              component="h1"
              sx={{
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                fontSize: { xs: "2.05rem", sm: "3.1rem", md: "3.65rem", lg: "4rem" },
                overflowWrap: "break-word",
                mb: 2.8,
              }}
            >
              <Box
                component={motion.span}
                variants={heroReveal}
                custom={0.18}
                sx={{ display: "block", color: "#FFFFFF", mb: 0.4 }}
              >
                Let&apos;s Connect and
              </Box>
              <Box
                component={motion.span}
                variants={heroReveal}
                custom={0.32}
                sx={{
                  display: "block",
                  background:
                    "linear-gradient(90deg, #60A5FA 0%, #818CF8 50%, #22D3EE 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Build What&apos;s Next.
              </Box>
            </Typography>

            <Typography
              component={motion.p}
              variants={heroReveal}
              custom={0.48}
              sx={{
                color: "rgba(226,232,240,0.92)",
                fontSize: { xs: "1rem", sm: "1.1rem", md: "1.18rem" },
                lineHeight: 1.75,
                maxWidth: 740,
              }}
            >
              Share your ideas, business challenges and technology requirements
              with us. Together, let&apos;s explore how AI and intelligent
              technology can bring your vision to life.
            </Typography>
          </Box>
        </Container>
      </Box>

      <Box
        sx={{
          position: "relative",
          py: { xs: 8, md: 12 },
          overflowX: "clip",
          overflowY: "hidden",
          background:
            "radial-gradient(ellipse 55% 45% at 8% 18%, rgba(37,99,235,0.20), transparent 62%), radial-gradient(ellipse 55% 45% at 92% 82%, rgba(124,58,237,0.22), transparent 62%), linear-gradient(180deg, #040B1D 0%, #091030 48%, #050B21 100%)",
          borderTop: "1px solid rgba(56,189,248,0.16)",
        }}
      >
        {/* Subtle decorative background glows */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "radial-gradient(480px circle at 50% 6%, rgba(56,189,248,0.08), transparent 65%)",
          }}
        />

        <Container maxWidth="xl" sx={{ position: "relative", zIndex: 1 }}>
          {/* Section heading */}
          <Box
            component={motion.div}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            sx={{
              textAlign: "center",
              maxWidth: 780,
              mx: "auto",
              mb: { xs: 6, md: 8 },
            }}
          >
            <Typography
              component={motion.p}
              variants={heroReveal}
              custom={0.05}
              sx={{
                color: "#38BDF8",
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                fontSize: "0.85rem",
                mb: 1.5,
              }}
            >
              Connect With Our Team
            </Typography>

            <Typography
              component={motion.h2}
              variants={heroReveal}
              custom={0.18}
              variant="h3"
              sx={{
                color: "#FFFFFF",
                fontWeight: 800,
                letterSpacing: "-0.025em",
                lineHeight: 1.2,
                mb: 2,
              }}
            >
              Let&apos;s Shape Your Next{" "}
              <Box
                component="span"
                sx={{
                  background:
                    "linear-gradient(90deg, #60A5FA 0%, #A78BFA 55%, #22D3EE 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Technology Solution
              </Box>
            </Typography>

            <Typography
              component={motion.p}
              variants={heroReveal}
              custom={0.32}
              sx={{
                color: "#CBD5E1",
                lineHeight: 1.8,
                fontSize: "1.05rem",
              }}
            >
              Share your ideas, business challenges and technology requirements
              with LogicoreOne. Together, we can explore intelligent AI
              solutions, automation and modern technologies tailored to your
              goals.
            </Typography>
          </Box>

          {/* Main grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "1.05fr 0.95fr" },
              gap: { xs: 4, lg: 5 },
              alignItems: "stretch",
            }}
          >
            {/* Contact form */}
            <Box
              id="contact-form"
              component={motion.div}
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              sx={{ scrollMarginTop: 100 }}
            >
              <Card
                sx={{
                  height: "100%",
                  borderRadius: "20px",
                  backgroundColor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "0 20px 60px rgba(15, 23, 42, 0.10)",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    height: 4,
                    background:
                      "linear-gradient(90deg, #2563EB, #7C3AED, #06B6D4)",
                  }}
                />

                <CardContent sx={{ p: { xs: 3, md: 5 } }}>
                  <Typography
                    component="h3"
                    variant="h4"
                    sx={{ color: "text.primary", fontWeight: 800, mb: 1.5 }}
                  >
                    Tell Us About Your Requirements
                  </Typography>

                  <Typography
                    sx={{ color: "text.secondary", lineHeight: 1.7, mb: 4 }}
                  >
                    Share your ideas, business challenges and technology
                    requirements so we can understand how to help you.
                  </Typography>

                  {status && (
                    <Alert
                      severity={status.type}
                      sx={{ mb: 3, borderRadius: "12px" }}
                      action={
                        status.mailtoUrl ? (
                          <Button
                            color="inherit"
                            size="small"
                            component="a"
                            href={status.mailtoUrl}
                          >
                            Open Email
                          </Button>
                        ) : undefined
                      }
                    >
                      {status.message}
                    </Alert>
                  )}

                  <Box component="form" onSubmit={handleSubmit} noValidate>
                    {/* Row 1: Full Name & Email Address */}
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                        gap: 2.5,
                      }}
                    >
                      <TextField
                        fullWidth
                        required
                        label="Full Name"
                        placeholder="Enter your full name"
                        name="name"
                        autoComplete="name"
                        error={Boolean(fieldErrors.name)}
                        helperText={fieldErrors.name}
                        slotProps={{ htmlInput: { maxLength: 100 } }}
                        value={formData.name}
                        onChange={handleChange}
                        sx={fieldSx}
                      />

                      <TextField
                        fullWidth
                        required
                        type="email"
                        label="Email Address"
                        placeholder="Enter your email address"
                        name="email"
                        autoComplete="email"
                        error={Boolean(fieldErrors.email)}
                        helperText={fieldErrors.email}
                        slotProps={{ htmlInput: { maxLength: 150 } }}
                        value={formData.email}
                        onChange={handleChange}
                        sx={fieldSx}
                      />
                    </Box>

                    {/* Row 2: Company Name & Phone Number */}
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                        gap: 2.5,
                        mt: 2.5,
                      }}
                    >
                      <TextField
                        fullWidth
                        label="Company Name (Optional)"
                        placeholder="Enter your company name"
                        name="company"
                        autoComplete="organization"
                        slotProps={{ htmlInput: { maxLength: 120 } }}
                        value={formData.company}
                        onChange={handleChange}
                        sx={fieldSx}
                      />

                      <TextField
                        fullWidth
                        type="tel"
                        label="Phone Number (Optional)"
                        placeholder="Enter your phone number"
                        name="phone"
                        autoComplete="tel"
                        error={Boolean(fieldErrors.phone)}
                        helperText={fieldErrors.phone}
                        slotProps={{ htmlInput: { maxLength: 20 } }}
                        value={formData.phone}
                        onChange={handleChange}
                        sx={fieldSx}
                      />
                    </Box>

                    {/* Inquiry Type (Full width) */}
                    <TextField
                      select
                      fullWidth
                      required
                      label="Inquiry Type"
                      name="inquiryType"
                      error={Boolean(fieldErrors.inquiryType)}
                      helperText={fieldErrors.inquiryType}
                      value={formData.inquiryType}
                      onChange={handleChange}
                      sx={{ ...fieldSx, mt: 2.5 }}
                    >
                      {INQUIRY_TYPES.map((option) => (
                        <MenuItem key={option} value={option}>
                          {option}
                        </MenuItem>
                      ))}
                    </TextField>

                    {/* Service Interested In (Full width) */}
                    <TextField
                      select
                      fullWidth
                      label="Service Interested In (Optional)"
                      name="serviceInterestedIn"
                      value={formData.serviceInterestedIn}
                      onChange={handleChange}
                      sx={{ ...fieldSx, mt: 2.5 }}
                    >
                      <MenuItem value="">
                        <em>Select a service (optional)</em>
                      </MenuItem>
                      {SERVICE_OPTIONS.map((option) => (
                        <MenuItem key={option} value={option}>
                          {option}
                        </MenuItem>
                      ))}
                    </TextField>

                    {/* Requirements / Project Message (Full width) */}
                    <TextField
                      fullWidth
                      required
                      multiline
                      minRows={5}
                      label="Tell Us About Your Requirements or Project"
                      placeholder="Describe your project, business challenge or technology requirements."
                      name="message"
                      error={Boolean(fieldErrors.message)}
                      helperText={fieldErrors.message}
                      slotProps={{ htmlInput: { maxLength: 2500 } }}
                      value={formData.message}
                      onChange={handleChange}
                      sx={{ ...fieldSx, mt: 2.5 }}
                    />

                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      disabled={submitting}
                      endIcon={
                        submitting ? (
                          <CircularProgress size={18} color="inherit" />
                        ) : (
                          <ArrowForwardIcon />
                        )
                      }
                      sx={{
                        mt: 3.5,
                        px: 3.8,
                        py: 1.45,
                        minWidth: { xs: 0, sm: 230 },
                        width: { xs: "100%", sm: "auto" },
                        borderRadius: "12px",
                        fontWeight: 700,
                        textTransform: "none",
                        fontSize: "1rem",
                        background:
                          "linear-gradient(90deg, #2563EB, #7C3AED)",
                        boxShadow: "0 12px 30px rgba(37, 99, 235, 0.28)",
                        transition:
                          "transform 0.25s ease, box-shadow 0.25s ease",
                        "&:hover": {
                          transform: "translateY(-2px)",
                          background:
                            "linear-gradient(90deg, #1D4ED8, #6D28D9)",
                          boxShadow: "0 16px 36px rgba(37, 99, 235, 0.38)",
                        },
                      }}
                    >
                      {submitting ? "Submitting..." : "Submit Your Inquiry"}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Box>

            {/* Company info + map */}
            <Box
              component={motion.div}
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
              sx={{ display: "flex", flexDirection: "column", gap: 3 }}
            >
              <Card
                sx={{
                  backgroundColor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "0 20px 60px rgba(15, 23, 42, 0.10)",
                }}
              >
                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  <Typography
                    component="h3"
                    variant="h4"
                    sx={{ color: "text.primary", fontWeight: 800, mb: 1 }}
                  >
                    Contact Information
                  </Typography>

                  <Typography
                    sx={{ color: "text.secondary", lineHeight: 1.7, mb: 4 }}
                  >
                    Connect with our team to discuss AI, automation, analytics,
                    and software opportunities.
                  </Typography>

                  {/* Company */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 2,
                      mb: 3,
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 3,
                        color: "#FFFFFF",
                        background:
                          "linear-gradient(135deg, #2563EB, #7C3AED)",
                      }}
                    >
                      <BusinessOutlinedIcon />
                    </Box>

                    <Box>
                      <Typography
                        sx={{
                          color: "text.secondary",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          mb: 0.5,
                        }}
                      >
                        COMPANY
                      </Typography>

                      <Typography
                        sx={{
                          color: "text.primary",
                          fontWeight: 700,
                          fontSize: "1.05rem",
                        }}
                      >
                        {COMPANY_NAME}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Email */}
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 2,
                      mb: 3,
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 3,
                        color: "#FFFFFF",
                        background:
                          "linear-gradient(135deg, #0891B2, #2563EB)",
                      }}
                    >
                      <EmailOutlinedIcon />
                    </Box>

                    <Box>
                      <Typography
                        sx={{
                          color: "text.secondary",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          mb: 0.5,
                        }}
                      >
                        EMAIL
                      </Typography>

                      <Link
                        href={`mailto:${COMPANY_EMAIL}`}
                        underline="hover"
                        sx={{
                          color: "text.primary",
                          fontWeight: 600,
                          wordBreak: "break-word",
                          "&:hover": { color: "primary.main" },
                        }}
                      >
                        {COMPANY_EMAIL}
                      </Link>
                    </Box>
                  </Box>

                  {/* Address */}
                  <Box
                    sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 3,
                        color: "#FFFFFF",
                        background:
                          "linear-gradient(135deg, #7C3AED, #2563EB)",
                      }}
                    >
                      <LocationOnOutlinedIcon />
                    </Box>

                    <Box>
                      <Typography
                        sx={{
                          color: "text.secondary",
                          fontSize: "0.85rem",
                          fontWeight: 700,
                          mb: 0.5,
                        }}
                      >
                        OFFICE
                      </Typography>

                      <Typography
                        sx={{
                          color: "text.primary",
                          fontWeight: 600,
                          lineHeight: 1.7,
                        }}
                      >
                        {COMPANY_NAME}
                        <br />
                        {COMPANY_ADDRESS.street}
                        <br />
                        {COMPANY_ADDRESS.cityStateZip}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>

              {/* Map */}
              <Card
                sx={{
                  backgroundColor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                  overflow: "hidden",
                  boxShadow: "0 20px 60px rgba(15, 23, 42, 0.10)",
                }}
              >
                <Box
                  component="iframe"
                  title={`${COMPANY_NAME} Office Location`}
                  src="https://www.google.com/maps?q=21495%20Ridgetop%20Circle%20Suite%20104%20Sterling%20VA%2020166&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  sx={{
                    display: "block",
                    width: "100%",
                    height: { xs: 300, md: 340 },
                    border: 0,
                  }}
                />
              </Card>
            </Box>
          </Box>
        </Container>
      </Box>
    </>
  );
}

export default ContactPage;
