export const COMPANY_NAME = "LogicoreOne";

export const SITE_URL = "https://www.logicoreone.com";

export const COMPANY_EMAIL = "contact@logicoreone.com";

export const COMPANY_ADDRESS = {
  street: "21495 Ridgetop Circle, Suite 104",
  cityStateZip: "Sterling, VA 20166",
};

export const HAS_BACKEND_API = Boolean(import.meta.env.VITE_API_BASE_URL);

export const NAV_ITEMS = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About Us",
    path: "/about",
  },
  {
    label: "AI Capabilities",
    path: "/ai-solutions",
  },
  {
    label: "Services",
    path: "/services",
  },
  {
    label: "Projects",
    path: "/projects",
  },
  {
    label: "Contact Us",
    path: "/contact",
  },
];
