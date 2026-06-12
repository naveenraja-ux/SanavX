import React, { useState } from "react";
import { TESTIMONIALS_DATA } from "../data/agencyData";
import { Quote, MessageSquareQuote, SlidersHorizontal, Sparkles } from "lucide-react";

export default function Testimonials() {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = ["All", "Healthcare", "Real Estate", "Education"];

  const filteredTestimonials = TESTIMONIALS_DATA.filter((t) => {
    if (activeFilter === "All") return true;
    return t.tags.some((tag) => tag.toLowerCase().includes(activeFilter.toLowerCase()));
  });

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-black relative border-b border-border-brand"
    >
      <div className="absolute top-1/4 left-1/4 w-[280px] h-[280px] rounded-full bg-accent/[0.04] blur-[110px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Intro parameters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-4 block font-medium">
              // REPUTATION PROOF
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight leading-none mb-1">
              Client Testimonials
            </h2>
          </div>

          {/* Premium Filter controls */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-mono text-[10px] uppercase tracking-widest text-text-secondary mr-2 flex items-center gap-1.5 hidden sm:inline-flex">
              <SlidersHorizontal className="w-3.5 h-3.5 text-accent" /> Filter domain:
            </span>
            
            <div className="flex bg-[#0A0A0B] p-1 rounded-sm border border-white/5 gap-1 shadow-inner">
              {categories.map((cat) => {
                const isActive = activeFilter === cat;
                return (
                  <button
                    id={`testimonial-filter-${cat.toLowerCase().replace(" ", "-")}`}
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-4 py-1.5 rounded-xs font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? "bg-accent text-white font-semibold shadow-[0_2px_10px_rgba(4,121,246,0.3)]"
                        : "text-[#A1A1AA] hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Testimonials Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="testimonials-container">
          {filteredTestimonials.map((testimonial, i) => (
            <div
              id={`testimonial-card-${i}`}
              key={testimonial.author}
              className="relative p-8 md:p-10 rounded border border-white/5 bg-surface-card hover:border-accent/40 hover:shadow-[0_4px_30px_rgba(4,121,246,0.1)] transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              {/* Decorative block quote watermark */}
              <div className="absolute right-4 top-4 opacity-[0.02] text-white pointer-events-none">
                <Quote className="w-24 h-24 stroke-[1px]" />
              </div>

              <div>
                <div className="flex items-center gap-1.5 mb-6">
                  {testimonial.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="font-mono text-[8px] uppercase tracking-widest text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20 font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="font-sans text-white text-sm sm:text-base md:text-lg leading-relaxed tracking-wide mb-8 font-light italic">
                  "{testimonial.quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="font-display font-bold text-sm text-white tracking-tight">
                    {testimonial.author}
                  </span>
                  <span className="font-sans text-[10px] text-text-secondary mt-0.5">
                    {testimonial.role}, <strong className="text-white font-medium">{testimonial.company}</strong>
                  </span>
                </div>

                <div className="w-8 h-8 rounded bg-[#121214] border border-white/5 flex items-center justify-center text-accent/50 group-hover:text-accent transition-colors">
                  <MessageSquareQuote className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
          
          {filteredTestimonials.length === 0 && (
            <div className="col-span-2 text-center py-16 bg-[#0A0A0C] border border-white/5 rounded">
              <span className="font-mono text-sm text-[#A1A1AA] block mb-3">// NO SPECIFIC REVIEWS FOUND FOR SECTOR</span>
              <button
                onClick={() => setActiveFilter("All")}
                className="px-4 py-2 bg-accent text-white font-mono text-xs uppercase rounded cursor-pointer"
              >
                Show All testimonials
              </button>
            </div>
          )}
        </div>

        {/* Dynamic quote footer */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-white/5 bg-[#050505] rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#A1A0AA]">
              REPUTATION SCORE // 100% SUCCESSFUL ENGAGEMENTS
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
