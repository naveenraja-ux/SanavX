import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ImpactMetrics from "./components/ImpactMetrics";
import About from "./components/About";
import Services from "./components/Services";
import Toolkit from "./components/Toolkit";
import SelectedWork from "./components/SelectedWork";
import WhyChooseUs from "./components/WhyChooseUs";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-accent selection:text-white">
      {/* Decorative Floating ambient lights for global viewport */}
      <div className="absolute top-[18%] left-1/3 w-[300px] h-[300px] rounded-full bg-accent/3 blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[45%] right-1/4 w-[380px] h-[380px] rounded-full bg-[#0479F6]/4 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-[75%] left-1/4 w-[280px] h-[280px] rounded-full bg-[#3498db]/3 blur-[130px] pointer-events-none -z-10" />

      {/* Main Structural Framework pages */}
      <Header />
      <main id="primary-agency-canvas">
        <Hero />
        <ImpactMetrics />
        <About />
        <Services />
        <Toolkit />
        <SelectedWork />
        <WhyChooseUs />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
