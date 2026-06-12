import React from "react";
import { ArrowRight, ChevronDown, Award, Rocket, Radio } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const scrollIntoSection = (href: string) => {
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero-canvas-viewport"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-32 pb-16 overflow-hidden bg-black"
    >
      {/* Premium Ambient Floating Lights */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-[#0479F6]/15 blur-[120px] absolute-light animate-pulse duration-[8000ms] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-600/10 blur-[140px] absolute-light animate-pulse duration-[12000ms] pointer-events-none -z-10" />
      
      {/* Design Grid Overlays */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none -z-20" />

      {/* Floating subtle particle lines */}
      <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900 via-transparent to-transparent pointer-events-none -z-10" />

      <div className="w-full max-w-5xl text-center flex flex-col items-center">
        
        {/* Availability Badge */}
        <motion.div
          id="hero-availability-badge"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-card border border-border-brand shadow-[0_4px_30px_rgba(0,0,0,0.8)] backdrop-blur-md mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-mono text-[10px] uppercase text-[#E4E4E7] tracking-[0.2em] font-medium flex items-center gap-1.5">
            <Radio className="w-3 h-3 text-accent" /> Available for Projects Worldwide
          </span>
        </motion.div>

        {/* Master Heading */}
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 30, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="font-display font-black text-5xl sm:text-6xl md:text-8xl tracking-tight text-white leading-[0.95] mb-8"
        >
          <span className="relative inline-block text-white">
            Content That Connects.
          </span>
          <br />
          <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent via-[#3498db] to-white font-black text-glow">
            Brands That Grow.
          </span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          id="hero-subheading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl text-text-secondary font-sans text-sm sm:text-base md:text-lg leading-relaxed mb-12 tracking-wide text-center"
        >
          <strong className="text-white font-medium">SANAVX STUDIO</strong> helps brands grow through social media management, content creation, video editing, creative branding, and modern digital experiences designed to generate attention, trust, and business growth.
        </motion.p>

        {/* Action Controls */}
        <motion.div
          id="hero-action-buttons"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center justify-center mb-16"
        >
          <button
            id="hero-view-work-btn"
            onClick={() => scrollIntoSection("#work")}
            className="w-full sm:w-auto px-8 py-4 rounded font-sans text-xs tracking-widest font-semibold uppercase bg-white text-black hover:bg-neutral-200 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2.5 shadow-[0_10px_30px_rgba(255,255,255,0.08)] cursor-pointer"
          >
            <span>View Our Work</span>
            <ArrowRight className="w-3.5 h-3.5 text-black" />
          </button>

          <button
            id="hero-lets-talk-btn"
            onClick={() => scrollIntoSection("#contact")}
            className="w-full sm:w-auto px-8 py-4 rounded font-sans text-xs tracking-widest font-semibold uppercase border border-accent text-white bg-accent/5 hover:bg-accent/15 hover:-translate-y-0.5 active:translate-y-0 transition-all justify-center items-center flex gap-2 shadow-[0_0_20px_rgba(4,121,246,0.2)] cursor-pointer"
          >
            <span>Let's Talk</span>
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => scrollIntoSection("#metrics")}
        >
          <span className="font-mono text-[9px] text-[#A1A1AA] uppercase tracking-[0.3em]">
            SCROLL TO EXPLORE
          </span>
          <ChevronDown className="w-4 h-4 text-[#A1A1AA] animate-bounce" />
        </motion.div>

      </div>
    </section>
  );
}
