"use client";

import { useNavStore, type PageSlug } from "@/lib/store";
import Navbar from "@/components/jd/Navbar";
import Footer from "@/components/jd/Footer";
import FloatingCTA from "@/components/jd/FloatingCTA";
import ChatBot from "@/components/jd/ChatBot";
import HomePage from "@/components/jd/pages/HomePage";
import ServicesPage from "@/components/jd/pages/ServicesPage";
import ServiceDetailPage from "@/components/jd/pages/ServiceDetailPage";
import AboutPage from "@/components/jd/pages/AboutPage";
import ProcessPage from "@/components/jd/pages/ProcessPage";
import ProjectsPage from "@/components/jd/pages/ProjectsPage";
import ProjectDetailPage from "@/components/jd/pages/ProjectDetailPage";
import AreasPage from "@/components/jd/pages/AreasPage";
import ContactPage from "@/components/jd/pages/ContactPage";

const pageComponents: Record<PageSlug, React.ComponentType> = {
  home: HomePage,
  services: ServicesPage,
  "service-detail": ServiceDetailPage,
  about: AboutPage,
  process: ProcessPage,
  projects: ProjectsPage,
  "project-detail": ProjectDetailPage,
  areas: AreasPage,
  contact: ContactPage,
};

export default function AppRouter() {
  const currentPage = useNavStore((s) => s.currentPage);
  const PageComponent = pageComponents[currentPage] || HomePage;

  // Use a key based on currentPage so React mounts fresh on navigation.
  // This gives natural mount animations from framer-motion while avoiding
  // the stale closure / setState-in-effect issue.
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageComponent key={currentPage} />
      </main>
      <Footer />
      <FloatingCTA />
      <ChatBot />
    </div>
  );
}
