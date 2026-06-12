import React from "react";
import { ArrowUp, Instagram, Linkedin, Palette, Globe, Play } from "lucide-react";

export default function Footer() {
  const handleScrollTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = 2026;

  return (
    <footer
      id="main-brand-footer"
      className="bg-black py-16 border-t border-border-brand relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-12">
          
          {/* Column A: Logo branding identity & Description (md:col-span-5) */}
          <div className="md:col-span-5 flex flex-col justify-start">
            <div className="flex items-center mb-6 select-none">
              <img
                src="https://dear-red-gpfhvkel.edgeone.app/logo%20sanavx.png"
                alt="SANAVX STUDIO"
                className="h-16 sm:h-20 md:h-24 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="font-sans text-xs sm:text-xs text-text-secondary leading-relaxed tracking-wide max-w-sm mb-6">
              Helping brands create meaningful digital experiences through strategy, content, design, and innovation. We design specifically to generate consumer trust and business velocity.
            </p>

            <span className="font-sans text-[10px] text-text-secondary/40 font-semibold tracking-widest uppercase">
              CREATIVE DIGITAL AGENCY // EST. 2026
            </span>
          </div>

          {/* Column B: Quick navigation footer links (md:col-span-3) */}
          <div className="md:col-span-3 flex flex-col">
            <h4 className="font-mono text-[10px] uppercase text-[#CCCCCC] tracking-widest font-semibold mb-6 pb-2 border-b border-white/5">
              // QUICK LINKS Navigation
            </h4>
            
            <nav className="flex flex-col gap-3.5">
              {[
                { name: "About SANAVX", href: "#about" },
                { name: "Strategic Services", href: "#services" },
                { name: "Selected Portfolio", href: "#work" },
                { name: "The Process Way", href: "#process" },
                { name: "Initiate Intake", href: "#contact" }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="font-sans text-xs text-text-secondary hover:text-accent transition-colors tracking-wide hover:translate-x-0.5 transition-transform"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Column C: Social integrations (md:col-span-4) */}
          <div className="md:col-span-4 flex flex-col">
            <h4 className="font-mono text-[10px] uppercase text-[#CCCCCC] tracking-widest font-semibold mb-6 pb-2 border-b border-white/5">
              // CONNECT channels
            </h4>

            <div className="flex flex-col gap-3">
              {[
                { name: "Instagram", link: "https://instagram.com/sanavxstudio", handle: "@sanavxstudio", icon: <Instagram className="w-3.5 h-3.5 text-accent" /> },
                { name: "LinkedIn", link: "https://linkedin.com", handle: "SANAVX Studio", icon: <Linkedin className="w-3.5 h-3.5 text-accent" /> },
                { name: "Behance", link: "https://behance.net", handle: "sanavxstudio", icon: <Palette className="w-3.5 h-3.5 text-accent" /> }
              ].map((soc) => (
                <a
                  key={soc.name}
                  href={soc.link}
                  target="_blank"
                  rel="no-referrer noreferrer"
                  className="flex items-center justify-between p-3.5 rounded bg-surface-card border border-white/5 hover:border-accent hover:bg-[#0A0A0C] transition-all group"
                >
                  <div className="flex items-center gap-3">
                    {soc.icon}
                    <span className="font-sans text-xs text-white font-medium group-hover:text-accent transition-colors">
                      {soc.name}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-text-secondary group-hover:text-white transition-colors">
                    {soc.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Divider line */}
        <div className="h-[1px] bg-white/5 w-full mb-8" />

        {/* Core copyright footer bottom parameters */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <p className="font-sans text-[11px] text-text-secondary tracking-wide">
              © {currentYear} SANAVX STUDIO. All Rights Reserved.
            </p>
            <div className="hidden sm:block h-3.5 w-[1px] bg-white/10" />
            <p className="font-mono text-[9px] text-[#A1A1AA] tracking-[0.2em]">
              AGENCY CLASS DESIGN
            </p>
          </div>

          <button
            id="back-to-top-btn"
            onClick={handleScrollTop}
            className="p-3 bg-surface-card border border-white/10 hover:border-accent hover:text-accent rounded text-white font-mono text-[9px] tracking-widest uppercase flex items-center gap-2 cursor-pointer hover:-translate-y-1 transition-all shadow-md group"
            title="Scroll back to top"
          >
            <span>Top</span>
            <ArrowUp className="w-3 h-3 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
