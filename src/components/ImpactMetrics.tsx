import React, { useState, useEffect, useRef } from "react";
import { AGENCY_METRICS } from "../data/agencyData";
import { Activity, Play, Image, Layers, Smile } from "lucide-react";
import { motion, useInView } from "motion/react";

// Helper component to do animated sequential counter
function Counter({ value, number, suffix }: { value: string; number: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const isInView = useInView(elementRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1800; // ms
    const stepTime = Math.max(Math.floor(duration / number), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(number / 50); // Increment chunk size
      if (start >= number) {
        setCount(number);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, number]);

  return (
    <span ref={elementRef} className="font-display font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
      {count}
      <span className="text-accent ml-0.5">{suffix}</span>
    </span>
  );
}

export default function ImpactMetrics() {
  // Matching icons for each stat
  const iconMap = [
    <Play className="w-5 h-5 text-accent" />,
    <Activity className="w-5 h-5 text-accent" />,
    <Image className="w-5 h-5 text-accent" />,
    <Layers className="w-5 h-5 text-accent" />,
    <Smile className="w-5 h-5 text-accent" />
  ];

  return (
    <section
      id="metrics"
      className="py-16 md:py-24 bg-black border-y border-border-brand relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#0479F6]/2 pointer-events-none -z-10" />
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 sm:gap-8">
          {AGENCY_METRICS.map((metric, i) => (
            <motion.div
              id={`metric-card-${i}`}
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative p-6 px-4 md:px-6 rounded bg-surface-card border border-border-brand hover:border-accent/30 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              {/* Subtle hover background highlight */}
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <div className="absolute top-0 right-0 w-8 h-8 rounded-bl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                {iconMap[i]}
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="font-mono text-[9px] text-[#A1A1AA] uppercase tracking-[0.25em]">
                  METRIC {i + 1}
                </div>
                <Counter value={metric.value} number={metric.number} suffix={metric.suffix} />
              </div>

              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="font-sans text-[11px] font-semibold tracking-wider text-text-secondary group-hover:text-white transition-colors duration-300">
                  {metric.label}
                </span>
                <span className="text-[9px] font-mono text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  // REAL TIME
                </span>
              </div>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
