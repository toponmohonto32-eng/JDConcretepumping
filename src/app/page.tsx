"use client";

import Navbar from "@/components/jd/Navbar";
import Hero from "@/components/jd/Hero";
import Services from "@/components/jd/Services";
import Stats from "@/components/jd/Stats";
import Projects from "@/components/jd/Projects";
import WhyChooseUs from "@/components/jd/WhyChooseUs";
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
        <Services />
        <Stats />
        <Projects />
        <WhyChooseUs />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
