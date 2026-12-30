import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ScrollToTop from "../components/common/ScrollToTop";

const HomePage = lazy(() => import("../pages/Home/HomePage"));
const AboutPage = lazy(() => import("../pages/About/AboutPage"));
const AISolutionsPage = lazy(() => import("../pages/AISolutions/AISolutionsPage"));
const ServicesPage = lazy(() => import("../pages/Services/ServicesPage"));
const ProjectsPage = lazy(() => import("../pages/Projects/ProjectsPage"));
const ProjectDetailsPage = lazy(
  () => import("../pages/Projects/ProjectDetailsPage"),
);
const ContactPage = lazy(() => import("../pages/Contact/ContactPage"));

function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/ai-solutions" element={<AISolutionsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default AppRoutes;
