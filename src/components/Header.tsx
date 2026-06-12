import React, { useState, useEffect } from "react";
import { Menu, X, Clock, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);

  // Dynamic system clock
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");
      const seconds = String(date.getSeconds()).padStart(2, "0");
      setCurrentTime(`${hours}:${minutes}:${seconds}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Listen to scroll to add border & backdrop blur
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Work", href: "#work" },
    { name: "Process", href: "#process" },
    { name: "Contact", href: "#contact" }
  ];

  const scrollIntoSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        id="main-navigation-header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/80 backdrop-blur-md border-b border-[rgba(255,255,255,0.08)] py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          
          {/* Logo Branding */}
          <a
            id="header-logo-brand"
            href="#"
            className="flex items-center focus:outline-none py-1"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <img
              src="https://dear-red-gpfhvkel.edgeone.app/logo%20sanavx.png"
              alt="SANAVX STUDIO"
              className="h-16 sm:h-20 md:h-24 w-auto object-contain hover:opacity-90 transition-opacity"
              referrerPolicy="no-referrer"
            />
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                id={`nav-link-${link.name.toLowerCase()}`}
                key={link.name}
                href={link.href}
                onClick={(e) => scrollIntoSection(e, link.href)}
                className="font-sans text-xs tracking-widest text-[#E4E4E7] hover:text-accent uppercase transition-colors duration-300 relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Clock & CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#0A0A0A] border border-white/5 font-mono text-[10px] text-text-secondary tracking-widest">
              <Clock className="w-3 h-3 text-accent animate-pulse" />
              <span>SFX-UTC</span>
              <span className="text-white font-medium">{currentTime || "00:00:00"}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            </div>
            
            <a
              id="header-cta-button"
              href="#contact"
              onClick={(e) => scrollIntoSection(e, "#contact")}
              className="relative overflow-hidden group px-4 py-2 rounded border border-accent/40 bg-accent/5 hover:bg-accent transition-all duration-300 flex items-center gap-2 text-white font-sans text-xs tracking-wider uppercase font-medium"
            >
              <span className="relative z-10">Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-accent to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </a>
          </div>

          {/* Mobile Hamburguer */}
          <div className="flex items-center gap-4 md:hidden">
            {/* Clock for mobile (compact) */}
            <div className="font-mono text-[10px] text-text-secondary bg-[#0A0A0A] px-2 py-1 rounded border border-white/5">
              {currentTime.substring(0, 5) || "00:00"}
            </div>
            <button
              id="mobile-menu-trigger"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded bg-surface-card border border-border-brand text-white focus:outline-none hover:border-accent transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-40 flex flex-col justify-between pt-24 pb-12 px-8 md:hidden"
          >
            {/* Background blur/accent lights in drawer */}
            <div className="absolute top-1/4 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -z-10" />

            <nav className="flex flex-col gap-6 mt-8">
              {navLinks.map((link, i) => (
                <motion.a
                  id={`mobile-nav-link-${link.name.toLowerCase()}`}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollIntoSection(e, link.href)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="font-display font-bold text-4xl text-white hover:text-accent transition-colors tracking-wide flex items-center justify-between group"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-6 h-6 text-white/20 group-hover:text-accent group-hover:translate-x-1 transition-all" />
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col gap-6"
            >
              <div className="h-[1.5px] bg-white/10 w-full" />
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#A1A1AA]">ESTABLISHED</span>
                  <span className="text-xs text-white font-mono">SANAVX STUDIO 2026</span>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-card border border-border-brand font-mono text-xs">
                  <Clock className="w-3.5 h-3.5 text-accent animate-pulse" />
                  <span className="text-white font-semibold">{currentTime || "00:00:00"}</span>
                </div>
              </div>

              <a
                id="mobile-drawer-cta"
                href="#contact"
                onClick={(e) => scrollIntoSection(e, "#contact")}
                className="w-full py-4 text-center rounded bg-accent active:bg-accent/80 hover:shadow-[0_0_20px_rgba(4,121,246,0.5)] font-sans font-bold text-xs tracking-widest uppercase transition-all duration-300"
              >
                Initiate Project Intake
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
