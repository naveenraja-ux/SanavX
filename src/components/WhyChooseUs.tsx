import React, { useState } from "react";
import { WHY_CHOOSE_DATA } from "../data/agencyData";
import { Sparkles, BarChart3, Clock, MessageSquare, ShieldAlert, Heart } from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseUs() {
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);

  // Helper icons to map each of the 6 reasons
  const iconMap = [
    <Sparkles className="w-5 h-5 text-accent" />,
    <BarChart3 className="w-5 h-5 text-accent" />,
    <Clock className="w-5 h-5 text-accent" />,
    <MessageSquare className="w-5 h-5 text-accent" />,
    <ShieldAlert className="w-5 h-5 text-accent" />,
    <Heart className="w-5 h-5 text-accent" />
  ];

  return (
    <section
      id="why-choose-us"
      className="py-24 md:py-32 bg-[#0A0A0A] relative overflow-hidden"
    >
      {/* Background gradients */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-accent/[0.03] blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-16 text-left">
          <span className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-4 block font-medium">
            // ADVANTAGE PARAMETERS
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight leading-none mb-4">
            Why Choose SANAVX STUDIO
          </h2>
          <p className="font-sans text-xs sm:text-sm text-text-secondary leading-relaxed tracking-wide max-w-xl">
            We operate at the intersection of cinematic design standards and clear quantitative economics. When you hire SANAVX, you gain direct creative administrators committed to real brand expansion.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="why-choose-bento">
          {WHY_CHOOSE_DATA.map((item, i) => (
            <motion.div
              id={`why-choose-card-${i}`}
              key={item.title}
              onMouseEnter={() => setHoveredCardIndex(i)}
              onMouseLeave={() => setHoveredCardIndex(null)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative p-8 rounded border bg-black transition-all duration-300 relative group overflow-hidden"
              style={{
                borderColor: hoveredCardIndex === i ? "#0479F6" : "rgba(255,255,255,0.08)",
                boxShadow: hoveredCardIndex === i ? "0 4px_30px_rgba(4,121,246,0.15)" : "none"
              }}
            >
              {/* Radial cursor highlight glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_var(--x,_50%)_var(--y,_50%),_rgba(4,121,246,0.08)_0%,_transparent_50%)] pointer-events-none" />

              <div className="flex flex-col gap-6 relative z-10 justify-between h-full min-h-[160px]">
                
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded bg-[#111111] border border-white/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    {iconMap[i]}
                  </div>
                  
                  <span className="font-mono text-[10px] text-text-secondary/40 group-hover:text-accent font-semibold">
                    ADV_0{i + 1}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <h3 className="font-display font-bold text-base sm:text-lg text-white tracking-tight group-hover:text-accent transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-xs text-text-secondary leading-relaxed tracking-wide">
                    {item.description}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
