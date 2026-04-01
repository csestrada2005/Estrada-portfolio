"use client";

import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#0A0A0A] text-[#E8E8E0] min-h-screen font-mono overflow-x-hidden">
      <Hero />
      <Metrics />
      <Projects />
      <Footer />
    </main>
  );
}
