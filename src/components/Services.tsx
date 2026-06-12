import React, { useState } from "react";
import { SERVICES_DATA } from "../data/agencyData";
import { Check, ArrowRight, Video, Sparkles, MessageSquare, Laptop, Plus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Services() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("01");

  // Icon representations
  const getIcon = (id: string) => {
    switch (id) {
      case "01":
        return <MessageSquare className="w-5 h-5 text-accent" />;
      case "02":
        return <Video className="w-5 h-5 text-accent" />;
      case "03":
        return <Sparkles className="w-5 h-5 text-accent" />;
      case "04":
        return <Laptop className="w-5 h-5 text-accent" />;
      default:
        return <Check className="w-5 h-5 text-accent" />;
    }
  };

  const selectedService = SERVICES_DATA.find((s) => s.id === selectedServiceId) || SERVICES_DATA[0];

  return (
    <section
      id="services"
      className="py-24 md:py-32 bg-[#0A0A0A] border-y border-border-brand relative"
    >
      {/* Background visual indicators */}
      <div className="absolute top-1/3 right-10 w-[250px] h-[250px] rounded-full bg-accent/3 blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-4 block">
              // METHODOLOGY
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight leading-none mb-1">
              Services That Help Brands Grow
            </h2>
          </div>
          <div className="max-w-md">
            <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed tracking-wide">
              We eliminate technical noise to deliver pure visual and strategic impact. Our focus is centered entirely on standard modern channels that generate direct attention and conversions.
            </p>
          </div>
        </div>

        {/* Master Selector Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Block: Interactive Service Selector Accordions (lg:col-span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {SERVICES_DATA.map((service) => {
              const isActive = selectedServiceId === service.id;
              return (
                <button
                  id={`service-trigger-${service.id}`}
                  key={service.id}
                  onClick={() => setSelectedServiceId(service.id)}
                  className={`w-full text-left p-6 rounded border transition-all duration-300 relative overflow-hidden group ${
                    isActive
                      ? "bg-black border-accent/60 shadow-[0_4px_30px_rgba(4,121,246,0.12)]"
                      : "bg-[#050505] border-white/5 hover:border-white/15"
                  }`}
                >
                  {/* Background overlay on active */}
                  {isActive && (
                    <div className="absolute inset-x-0 top-0 h-[2px] bg-accent" />
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      {/* Number tag */}
                      <span className={`font-mono text-xs font-semibold ${
                        isActive ? "text-accent" : "text-[#A1A1AA]/50"
                      }`}>
                        {service.id}
                      </span>
                      
                      <div className="flex flex-col">
                        <h3 className="font-display font-medium text-base text-white tracking-tight group-hover:text-accent transition-colors duration-200">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <div className={`p-1.5 rounded border transition-all ${
                      isActive 
                        ? "bg-accent/15 border-accent/40 text-white" 
                        : "bg-white/5 border-white/5 text-[#A1A1AA] group-hover:border-white/10"
                    }`}>
                      {getIcon(service.id)}
                    </div>
                  </div>

                  {/* Short descriptor */}
                  <p className="font-sans text-xs text-text-secondary mt-3 max-w-sm line-clamp-2 leading-relaxed">
                    {service.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Block: Dynamic Service Context View (lg:col-span-7) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                id="service-detail-view"
                key={selectedServiceId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-black rounded border border-white/10 p-8 md:p-12 relative overflow-hidden flex flex-col justify-between min-h-[480px]"
              >
                {/* Embedded stylized background artwork */}
                <div className={`absolute top-0 right-0 w-80 h-80 rounded-full bg-gradient-to-br ${selectedService.visualHighlight} opacity-[0.06] blur-[70px] pointer-events-none -z-10`} />
                <div className="absolute bottom-4 right-4 font-mono text-[120px] text-white/[0.015] font-black leading-none pointer-events-none select-none">
                  {selectedService.id}
                </div>

                <div>
                  <div className="flex items-center gap-3.5 mb-6">
                    <span className="font-mono text-xs text-accent uppercase tracking-[0.2em] font-semibold">
                      CAPABILITIES DEFINED
                    </span>
                    <div className="h-[1px] bg-white/10 flex-1" />
                    <span className="font-mono text-[10px] text-[#A1A1AA]">
                      ID SEC: {selectedService.id} // ACTIVE
                    </span>
                  </div>

                  <h3 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mb-4">
                    {selectedService.title}
                  </h3>

                  <p className="font-sans text-text-secondary text-sm sm:text-base leading-relaxed tracking-wide mb-8">
                    {selectedService.longDescription}
                  </p>

                  <div className="h-[1px] bg-white/5 w-full mb-8" />

                  <h4 className="font-mono text-[10px] tracking-widest text-[#E4E4E7] uppercase mb-4 font-medium flex items-center gap-2">
                    <Plus className="w-3.5 h-3.5 text-accent" /> WHAT WE DELIVER IN THIS PACKAGE:
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedService.capabilities.map((cap, i) => (
                      <div
                        id={`selected-service-capability-${i}`}
                        key={cap}
                        className="flex items-start gap-3 p-3.5 rounded bg-surface-card border border-white/5 hover:border-accent/40 hover:-translate-y-0.5 transition-all duration-300"
                      >
                        <div className="w-5 h-5 rounded bg-accent/20 flex items-center justify-center shrink-0 border border-accent/45">
                          <Check className="w-3 h-3 text-accent" />
                        </div>
                        <span className="font-sans text-xs text-white font-medium">
                          {cap}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] text-[#A1A1AA]">
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span>2026 Production SLA Applied</span>
                  </div>
                  
                  <a
                    id="service-cta-trigger"
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-white hover:text-accent font-bold transition-colors group-hover:translate-x-1 transition-transform"
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector("#contact");
                      if (element) element.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <span>Request pricing estimate</span>
                    <ArrowRight className="w-4.5 h-4.5 text-accent shrink-0" />
                  </a>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
