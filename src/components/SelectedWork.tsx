import React, { useState } from "react";
import { PROJECTS_DATA } from "../data/agencyData";
import { Project } from "../types";
import { X, ArrowUpRight, CheckCircle2, TrendingUp, Sparkles, Building, Landmark, Activity } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function SelectedWork() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Helper icons to match each project layout inside of details
  const getProjectIcon = (id: string) => {
    switch (id) {
      case "apollo-dental-clinic":
        return <Activity className="w-10 h-10 text-accent" />;
      case "rk-homes-developers":
        return <Building className="w-10 h-10 text-amber-500" />;
      case "apollo-dental-academy":
        return <Landmark className="w-10 h-10 text-cyan-400" />;
      case "healthcare-awareness":
        return <Sparkles className="w-10 h-10 text-emerald-400" />;
      default:
        return <Sparkles className="w-10 h-10 text-accent" />;
    }
  };

  return (
    <section
      id="work"
      className="py-24 md:py-32 bg-black relative"
    >
      {/* Background decorations */}
      <div className="absolute bottom-1/4 left-10 w-[300px] h-[300px] rounded-full bg-accent/3 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Head */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-4 block">
              // PORTFOLIO
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight leading-none mb-1">
              Selected Work
            </h2>
          </div>
          <div className="max-w-md">
            <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed tracking-wide">
              A curated collection of client partnerships where our content strategies and design systems transformed engagement into business assets. Click any card to explore the full case study.
            </p>
          </div>
        </div>

        {/* Project Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="projects-grid">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.div
              id={`project-card-${project.id}`}
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="group cursor-pointer relative"
              onClick={() => setSelectedProject(project)}
            >
              {/* Premium Card Surface Frame */}
              <div className="relative overflow-hidden rounded border border-white/5 bg-surface-card hover:border-accent/40 hover:shadow-[0_10px_40px_rgba(4,121,246,0.15)] transition-all duration-500 flex flex-col justify-between h-[420px]">
                
                {/* Visual Backdrop Representative Banner */}
                <div
                  className="h-48 w-full relative overflow-hidden flex items-center justify-center border-b border-white/[0.04]"
                  style={{ background: project.bannerColor }}
                >
                  {/* Subtle graphical grid overlay inside the visual banner */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  
                  {/* Display Key Metric Badge floating on top */}
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded border border-white/10 font-mono text-[10px] tracking-widest text-[#FFFFFF] font-bold flex items-center gap-1.5 shadow-lg">
                    <TrendingUp className="w-3.5 h-3.5 text-accent" />
                    <span>OUTCOME: {project.stat}</span>
                  </div>

                  <div className="transition-transform duration-700 group-hover:scale-105 select-none opacity-40">
                    {getProjectIcon(project.id)}
                  </div>
                </div>

                {/* Card Content parameters */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.slice(0, 3).map((tag, i) => (
                        <span
                          key={i}
                          className="font-mono text-[9px] uppercase tracking-wider text-text-secondary bg-[#121212] px-2.5 py-1 rounded border border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight group-hover:text-accent transition-colors duration-300">
                      {project.title}
                    </h3>
                    
                    <p className="font-sans text-xs text-text-secondary mt-2 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 mt-4 flex items-center justify-between">
                    <span className="font-sans text-[11px] uppercase tracking-wider text-[#E4E4E7] font-semibold group-hover:text-accent transition-colors">
                      Explore case study
                    </span>
                    <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:border-accent text-[#A1A1AA] group-hover:text-white transition-all duration-300">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Fullscreen Case Study Overlay Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            id="case-study-fullscreen-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 overflow-y-auto px-4 py-8 md:py-16 flex justify-center"
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              className="bg-surface-card border border-white/10 rounded-lg max-w-4xl w-full overflow-hidden shadow-[0_0_50px_rgba(4,121,246,0.3)] flex flex-col relative"
            >
              
              {/* Close floating button */}
              <button
                id="case-study-close-btn"
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/75 border border-white/15 text-white hover:border-accent hover:text-accent hover:scale-105 hover:rotate-90 transition-all duration-300 cursor-pointer"
                aria-label="Close Case Study"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Giant Banner */}
              <div
                className="h-64 sm:h-80 w-full relative flex items-center justify-center p-8 text-center"
                style={{ background: selectedProject.bannerColor }}
              >
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:2rem_2rem]" style={{ opacity: 0.4 }} />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-surface-card/45 to-transparent pointer-events-none" />
                
                <div className="relative z-10 flex flex-col items-center max-w-2xl text-balance">
                  {/* Icon */}
                  <div className="mb-4 p-4 rounded-full bg-black/50 border border-white/10 backdrop-blur-md">
                    {getProjectIcon(selectedProject.id)}
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-1">
                    {selectedProject.category}
                  </span>
                  <h2 className="font-display font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
                    {selectedProject.title}
                  </h2>
                </div>
              </div>

              {/* Content Panel */}
              <div className="p-6 sm:p-10 md:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
                  
                  {/* Left Column: Scope, results statistics, and deliverables (lg:col-span-8) */}
                  <div className="lg:col-span-8 flex flex-col gap-8">
                    
                    {/* Part A: Challenge */}
                    <div>
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent mb-3 font-semibold pb-1.5 border-b border-white/5">
                        // THE CHALLENGE
                      </h4>
                      <p className="font-sans text-[#E4E4E7] text-sm leading-relaxed tracking-wide">
                        {selectedProject.challenge}
                      </p>
                    </div>

                    {/* Part B: Strategic Solution */}
                    <div>
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent mb-3 font-semibold pb-1.5 border-b border-white/5">
                        // CREATIVE SOLUTION IMPLEMENTED
                      </h4>
                      <p className="font-sans text-[#E4E4E7] text-sm leading-relaxed tracking-wide">
                        {selectedProject.solution}
                      </p>
                    </div>

                    {/* Part C: Deliverables lists */}
                    <div>
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent mb-4 font-semibold pb-1.5 border-b border-white/5">
                        // DELIVERABLES INCLUDED IN SCOPE
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {selectedProject.deliverables.map((del, i) => (
                          <div
                            id={`case-study-deliverable-${i}`}
                            key={i}
                            className="flex items-center gap-2.5 p-3 rounded bg-black border border-white/5"
                          >
                            <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                            <span className="font-sans text-xs text-white font-medium">{del}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Right Column: Outcomes & Metrics summary (lg:col-span-4) */}
                  <div className="lg:col-span-4 flex flex-col gap-6 bg-black border border-white/5 rounded-lg p-6 justify-between h-fit">
                    
                    <div>
                      <span className="font-mono text-[10px] tracking-widest text-[#A1A1AA] uppercase block mb-1">
                        PARTNER CO-EFF:
                      </span>
                      <span className="text-sm font-semibold text-white font-display">
                        {selectedProject.client}
                      </span>
                    </div>

                    <div className="h-[1.5px] bg-white/5" />

                    <div>
                      <span className="font-mono text-[10px] text-accent uppercase tracking-widest font-semibold block mb-4">
                        // PERFORMANCE OUTCOMES
                      </span>
                      
                      <div className="flex flex-col gap-5">
                        {selectedProject.results.map((res, i) => (
                          <div
                            id={`case-study-result-${i}`}
                            key={i}
                            className="flex flex-col gap-1.5"
                          >
                            <span className="font-mono text-[11px] text-[#A1A1AA] uppercase tracking-wider block leading-snug">
                              METRIC {i + 1}:
                            </span>
                            <span className="font-sans text-xs text-white font-semibold leading-relaxed">
                              {res}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="h-[1.5px] bg-white/5" />

                    <div className="flex flex-col gap-3">
                      <div className="bg-accent/10 rounded px-3.5 py-2 border border-accent/20 flex items-center justify-between">
                        <span className="font-mono text-[9px] text-[#E4E4E7] tracking-wider uppercase">VERIFICATION STATUS</span>
                        <span className="font-mono text-[9px] text-accent font-bold">// SECURED</span>
                      </div>
                      
                      <button
                        onClick={() => setSelectedProject(null)}
                        className="w-full py-3 bg-white text-black font-semibold tracking-wider font-sans text-xs uppercase hover:bg-neutral-200 active:translate-y-0.5 transition-all text-center rounded cursor-pointer"
                      >
                        Return to Showcase
                      </button>
                    </div>

                  </div>

                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
