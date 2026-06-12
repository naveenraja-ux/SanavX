import React, { useState } from "react";
import { ShieldCheck, Target, HeartHandshake, Eye, Briefcase, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  const [activePartnerIndex, setActivePartnerIndex] = useState<number | null>(null);

  const partners = [
    {
      sector: "Healthcare Brands",
      desc: "Delivering empathetic educational content that establishes safety and schedules consults.",
      highlight: "Patient-first transparency"
    },
    {
      sector: "Real Estate Businesses",
      desc: "Architectural storytelling and cinematic media plans that appeal to high-end investors.",
      highlight: "Premium lifestyle design"
    },
    {
      sector: "Educational Institutions",
      desc: "Campaign architectures and visual blueprints designed to secure cohort registration.",
      highlight: "Academic authority"
    },
    {
      sector: "Disruptive Startups",
      desc: "High-level graphic collateral to convert audience attention into investment capital.",
      highlight: "Iterative agility"
    },
    {
      sector: "Local Companies",
      desc: "Optimized geographic assets generating consistent neighborhood loyalty and trade.",
      highlight: "Community loyalty"
    }
  ];

  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-black relative"
    >
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Label, visual vertical accent line, and badges */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <span className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-4 flex items-center gap-2">
              <span className="h-[1px] w-8 bg-accent" /> WHO WE ARE
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight leading-[1.1] mb-6">
              Empowering Brands <br />to Connect and Scale
            </h2>
            <div className="h-[2px] bg-gradient-to-r from-accent to-transparent w-3/4 mb-8" />
            
            <div className="flex flex-col gap-5 text-balance">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-accent mt-0.5 shrink-0">
                  <ShieldCheck className="w-3 h-3" />
                </div>
                <p className="font-sans text-[11px] uppercase tracking-widest text-text-secondary leading-normal">
                  Guaranteed Premium Design Quality
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-accent mt-0.5 shrink-0">
                  <Target className="w-3 h-3" />
                </div>
                <p className="font-sans text-[11px] uppercase tracking-widest text-text-secondary leading-normal">
                  Business-Outcome Focused Content
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-accent mt-0.5 shrink-0">
                  <HeartHandshake className="w-3 h-3" />
                </div>
                <p className="font-sans text-[11px] uppercase tracking-widest text-text-secondary leading-normal">
                  Dedicated Premium Accountability
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative of About and grid of industries */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div className="mb-12">
              <p className="font-sans text-[#E4E4E5] text-lg sm:text-xl leading-relaxed tracking-wide mb-6">
                <strong className="text-white font-semibold">SANAVX STUDIO</strong> is a creative digital agency helping businesses build a stronger online presence through content, branding, design, and digital experiences.
              </p>
              <p className="font-sans text-[#A1A1AA] text-sm sm:text-base leading-relaxed tracking-wide mb-6">
                We partner with healthcare brands, real estate businesses, educational institutions, startups, and local companies to create content that attracts attention, builds credibility, and supports long-term growth.
              </p>
              <p className="font-sans text-accent text-sm sm:text-base leading-relaxed font-medium tracking-wide">
                Our focus is simple: deliver creative work that produces real, quantifiable business value.
              </p>
            </div>

            {/* Interactive Industry Cards */}
            <div>
              <div className="flex items-center justify-between mb-6 pb-2 border-b border-white/5">
                <span className="font-mono text-[10px] tracking-widest text-[#E4E4E7] uppercase flex items-center gap-1.5 font-medium">
                  <Briefcase className="w-3.5 h-3.5 text-accent" /> KEY SECTORS WE ELEVATE
                </span>
                <span className="font-mono text-[9px] text-[#A1A1AA]">// HOVER TO CHIP DETAIL</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
                {partners.map((partner, i) => (
                  <div
                    id={`partner-card-${i}`}
                    key={partner.sector}
                    onMouseEnter={() => setActivePartnerIndex(i)}
                    onMouseLeave={() => setActivePartnerIndex(null)}
                    className={`relative p-5 rounded border transition-all duration-300 cursor-help flex flex-col justify-between ${
                      activePartnerIndex === i
                        ? "bg-surface-card border-accent shadow-[0_4px_25px_rgba(4,121,246,0.15)] -translate-y-1"
                        : "bg-surface-card/40 border-border-brand"
                    }`}
                  >
                    <div className="flex flex-col">
                      <span className="font-mono text-[10px] text-accent mb-2">0{i+1}</span>
                      <h4 className="font-display font-bold text-xs sm:text-sm text-white tracking-tight">
                        {partner.sector}
                      </h4>
                    </div>

                    <div className="mt-4">
                      {activePartnerIndex === i ? (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex flex-col gap-2"
                        >
                          <p className="font-sans text-[10px] text-[#A1A1AA] leading-normal">
                            {partner.desc}
                          </p>
                          <span className="text-[9px] font-mono uppercase tracking-wider text-accent border-t border-white/5 pt-1.5 mt-1 font-semibold block">
                            {partner.highlight}
                          </span>
                        </motion.div>
                      ) : (
                        <div className="flex items-center gap-1 text-[9px] font-mono text-[#A1A1AA]">
                          <span>Reveal context</span>
                          <ChevronRight className="w-3 h-3 text-[#A1A1AA]" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
