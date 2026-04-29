"use client";

import Navbar from "@/components/jd/Navbar";
import Hero from "@/components/jd/Hero";
import About from "@/components/jd/About";
import Services from "@/components/jd/Services";
import Stats from "@/components/jd/Stats";
import MissionVision from "@/components/jd/MissionVision";
import WhyWeBest from "@/components/jd/WhyWeBest";
import Process from "@/components/jd/Process";
import Projects from "@/components/jd/Projects";
import Gallery from "@/components/jd/Gallery";
import ServiceAreas from "@/components/jd/ServiceAreas";
import CommunityTrust from "@/components/jd/CommunityTrust";
import QuoteForm from "@/components/jd/QuoteForm";
import Contact from "@/components/jd/Contact";
import Footer from "@/components/jd/Footer";
import FloatingCTA from "@/components/jd/FloatingCTA";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Stats />
        <MissionVision />
        <WhyWeBest />
        <Process />
        <Projects />
        <Gallery />
        <ServiceAreas />
        <CommunityTrust />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
