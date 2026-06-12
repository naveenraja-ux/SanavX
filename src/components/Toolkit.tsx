import React from "react";
import { TOOLKIT_DATA } from "../data/agencyData";
import { Cpu, Hammer, Zap } from "lucide-react";

export default function Toolkit() {
  // Duplicate list to achieve seamless looping scroll
  const marqueeItems = [...TOOLKIT_DATA, ...TOOLKIT_DATA, ...TOOLKIT_DATA];
  const reverseItems = [...TOOLKIT_DATA].reverse();
  const marqueeItemsReverse = [...reverseItems, ...reverseItems, ...reverseItems];

  return (
    <section
      id="toolkit"
      className="py-20 md:py-24 bg-black overflow-hidden relative border-b border-border-brand"
    >
      {/* Background radial soft cyan-blue light to frame the toolkit */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#0479F6]/10 blur-[135px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 mb-12 text-center flex flex-col items-center">
        <span className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-3 flex items-center gap-1.5 font-medium">
          <Cpu className="w-3.5 h-3.5 text-accent" /> THE SANAVX STACK
        </span>
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight mb-4">
          Visual and Operational Stack
        </h2>
        <p className="max-w-lg font-sans text-xs sm:text-sm text-text-secondary leading-normal">
          We leverage the world's most performant design, editing, and deployment engines to maintain high-retention velocity and flawless creative delivery.
        </p>
      </div>

      <div className="relative w-full flex flex-col gap-5 select-none" id="dual-marquee-container">
        
        {/* Track 1: Moving left */}
        <div className="flex overflow-hidden w-full relative">
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          <div className="flex gap-4 pr-4 py-2 animate-marquee whitespace-nowrap">
            {marqueeItems.map((item, idx) => (
              <div
                id={`toolkit-marquee-l-${idx}`}
                key={`l-${idx}`}
                className="flex items-center gap-4 px-6 py-4 rounded bg-surface-card border border-border-brand hover:border-accent hover:shadow-[0_4px_25px_rgba(4,121,246,0.15)] transition-all duration-300 group cursor-default shrink-0 min-w-[200px]"
              >
                {/* Simulated Icon/Visual character */}
                <div className="w-7 h-7 rounded bg-[#161618] flex items-center justify-center font-mono text-xs font-bold text-white group-hover:bg-accent group-hover:text-white transition-colors">
                  {item.name.substring(0, 1)}
                </div>
                
                <div className="flex flex-col">
                  <span className="font-display font-semibold text-sm text-white tracking-tight group-hover:text-accent transition-colors">
                    {item.name}
                  </span>
                  <span className="font-sans text-[9px] text-[#A1A1AA] uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Track 2: Moving right */}
        <div className="flex overflow-hidden w-full relative">
          <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          <div className="flex gap-4 pr-4 py-2 animate-marquee-reverse whitespace-nowrap">
            {marqueeItemsReverse.map((item, idx) => (
              <div
                id={`toolkit-marquee-r-${idx}`}
                key={`r-${idx}`}
                className="flex items-center gap-4 px-6 py-4 rounded bg-surface-card border border-border-brand hover:border-accent hover:shadow-[0_4px_25px_rgba(4,121,246,0.15)] transition-all duration-300 group cursor-default shrink-0 min-w-[200px]"
              >
                {/* Simulated Icon/Visual character */}
                <div className="w-7 h-7 rounded bg-[#161618] flex items-center justify-center font-mono text-xs font-bold text-white group-hover:bg-accent group-hover:text-white transition-colors">
                  {item.name.substring(0, 1)}
                </div>
                
                <div className="flex flex-col">
                  <span className="font-display font-semibold text-sm text-white tracking-tight group-hover:text-accent transition-colors">
                    {item.name}
                  </span>
                  <span className="font-sans text-[9px] text-[#A1A1AA] uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 flex justify-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/2 border border-white/5 text-[9px] font-mono uppercase tracking-[0.2em] text-[#A1A1AA]">
          <Zap className="w-3 h-3 text-accent" /> Standardized Production Environments
        </div>
      </div>
    </section>
  );
}
