import React, { useState } from "react";
import { PROCESS_DATA } from "../data/agencyData";
import { ListChecks, Workflow, Compass, Sparkles, Milestone } from "lucide-react";
import { motion } from "motion/react";

export default function Process() {
  const [activeStepId, setActiveStepId] = useState<string>("01");

  // Icons matching each of the 5 process steps
  const getStepIcon = (id: string) => {
    switch (id) {
      case "01":
        return <Compass className="w-5 h-5 text-accent" />;
      case "02":
        return <Workflow className="w-5 h-5 text-accent" />;
      case "03":
        return <Sparkles className="w-5 h-5 text-accent" />;
      case "04":
        return <ListChecks className="w-5 h-5 text-accent" />;
      case "05":
        return <Milestone className="w-5 h-5 text-accent" />;
      default:
        return <Compass className="w-5 h-5 text-accent" />;
    }
  };

  return (
    <section
      id="process"
      className="py-24 md:py-32 bg-black relative border-b border-border-brand"
    >
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#0479F6]/2 blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Head Intro */}
        <div className="mb-16 md:mb-24 text-center max-w-2xl mx-auto flex flex-col items-center">
          <span className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-3 block font-medium">
            // OPERATIONAL HIGH-FIDELITY ROADMAP
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none mb-4">
            Our Progression Flow
          </h2>
          <p className="font-sans text-xs sm:text-sm text-text-secondary leading-normal text-center">
            How we translate your strategic objectives into optimized, cinematic, and functional digital deliverables. Click any stage to check technical tasks.
          </p>
        </div>

        {/* Dynamic Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Horizontal/Vertical Steps selector (lg:col-span-4) */}
          <div className="lg:col-span-5 flex flex-col gap-4 relative">
            {/* Visual connected line running background */}
            <div className="absolute left-[34px] top-4 bottom-4 w-[1.5px] bg-[#222225] hidden sm:block -z-10" />

            {PROCESS_DATA.map((step) => {
              const isSelected = activeStepId === step.id;
              return (
                <button
                  id={`process-step-tab-${step.id}`}
                  key={step.id}
                  onClick={() => setActiveStepId(step.id)}
                  className={`w-full text-left p-5 rounded border transition-all duration-300 relative flex items-center justify-between sm:justify-start gap-5 cursor-pointer ${
                    isSelected
                      ? "bg-surface-card border-accent shadow-[0_4px_30px_rgba(4,121,246,0.12)]"
                      : "bg-transparent border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    {/* Circle badge indicator */}
                    <div className={`w-10 h-10 rounded-full border flex items-center justify-center font-mono text-xs font-bold transition-all shrink-0 ${
                      isSelected
                        ? "bg-accent border-accent text-white font-black scale-105 shadow-[0_0_15px_rgba(4,121,246,0.6)]"
                        : "bg-[#111113] border-white/10 text-[#A1A1AA]"
                    }`}>
                      {step.id}
                    </div>

                    <div className="flex flex-col">
                      <h4 className="font-display font-bold text-sm tracking-tight text-white group-hover:text-accent transition-colors">
                        {step.title}
                      </h4>
                      <span className="font-sans text-[10px] text-[#A1A1AA] hidden sm:inline-block truncate max-w-[200px]">
                        {step.description}
                      </span>
                    </div>
                  </div>

                  <div className="p-2 bg-[#121214] border border-white/5 rounded block">
                    {getStepIcon(step.id)}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dynamic details drawer panel (lg:col-span-7) */}
          <div className="lg:col-span-7 h-full">
            {PROCESS_DATA.map((step) => {
              if (step.id !== activeStepId) return null;
              return (
                <motion.div
                  id="process-detail-panel"
                  key={step.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="bg-surface-card border border-white/10 rounded p-8 sm:p-12 relative overflow-hidden flex flex-col justify-between min-h-[360px]"
                >
                  {/* Subtle inner grid glow representor */}
                  <div className="absolute top-0 right-0 w-48 h-48 bg-accent/4 rounded-full blur-[80px]" />
                  
                  <div>
                    <span className="font-mono text-[10px] text-accent tracking-widest font-semibold block mb-2 uppercase">
                      ACTIVE MILESTONE FRAMEWAY: 0{step.id}
                    </span>
                    <h3 className="font-display font-black text-3xl text-white tracking-tight mb-4">
                      {step.title}
                    </h3>
                    <p className="font-sans text-text-secondary text-sm leading-relaxed tracking-wide mb-8">
                      {step.description}
                    </p>

                    <div className="h-[1.5px] bg-white/5 w-full mb-8" />

                    <h5 className="font-mono text-[9px] tracking-[0.250em] text-[#E4E4E7] uppercase mb-4 font-bold flex items-center gap-1.5">
                      // PROCESS COMPLIANCE VERIFICATIONS:
                    </h5>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {step.details.map((detail, idx) => (
                        <div
                          id={`process-compliance-detail-${idx}`}
                          key={idx}
                          className="flex items-center gap-3 p-3 rounded bg-black border border-white/5 hover:border-white/15 transition-all"
                        >
                          <span className="font-mono text-[10px] text-accent font-bold">
                            // 0{idx + 1}
                          </span>
                          <span className="font-sans text-xs text-white">
                            {detail}
                          </span>
                        </div>
                      ))}
                    </div>

                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                    <span className="font-mono text-[9px] text-[#A1A1AA] uppercase">
                      OPERATIONAL INDEX SLA: P_0{step.id}
                    </span>
                    <span className="font-mono text-[9px] text-accent">
                      // PERFECT COMPLIANCE
                    </span>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
