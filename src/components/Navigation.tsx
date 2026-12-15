import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const leftNav = [
  { name: "HOME", href: "#home" },
  { name: "ABOUT", href: "#about" },
  { name: "PORTFOLIO", href: "#portfolio" },
];

const rightNav = [
  { name: "SKILLS", href: "#skills" },
  { name: "CREDENTIALS", href: "#certifications" },
  { name: "SERVICES", href: "#freelancing" },
];

const allNav = [...leftNav, ...rightNav, { name: "CONTACT", href: "#contact" }];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min((y / docHeight) * 100, 100) : 0);

      const offsets = allNav.map((item) => {
        const el = document.querySelector(item.href);
        if (!el) return { href: item.href, top: Infinity };
        return {
          href: item.href,
          top: Math.abs(el.getBoundingClientRect().top - 120),
        };
      });

      const current = offsets.reduce((best, item) =>
        item.top < best.top ? item : best
      );
      if (current) setActiveSection(current.href);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#F6F4F0]/92 backdrop-blur-md hairline-b"
          : "bg-[#F6F4F0]/80 backdrop-blur-sm"
      }`}
    >
      {/* Subtle Vermilion Scroll Progress Line */}
      <div
        className="absolute bottom-0 left-0 h-[2px] bg-[#FF4829] transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <nav
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10"
        aria-label="Primary navigation"
      >
        <div className="flex items-center justify-between h-16 md:h-[74px]">
          {/* Left: Portfolio dot mark */}
          <button
            type="button"
            onClick={() => scrollToSection("#home")}
            className="flex items-center gap-2 font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-[#171412] hover:text-[#FF4829] transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded-md px-1"
            aria-label="Go to top — Vineel Bavisetti Portfolio"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF4829] flex-shrink-0" />
            <span>PORTFOLIO</span>
          </button>

          {/* Center: Split Editorial Navigation with Wordmark */}
          <div className="hidden lg:flex items-center gap-7">
            <div className="flex items-center gap-6">
              {leftNav.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => scrollToSection(item.href)}
                    className={`flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded px-1 py-1 ${
                      isActive
                        ? "text-[#171412] font-semibold"
                        : "text-[#5F5A56] hover:text-[#171412]"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#171412]"
                        aria-hidden="true"
                      />
                    )}
                    {item.name}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("#home")}
              className="font-display-poster text-xl tracking-[-0.04em] text-[#171412] hover:text-[#FF4829] transition-colors px-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded"
            >
              VINEEL
            </button>

            <div className="flex items-center gap-6">
              {rightNav.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => scrollToSection(item.href)}
                    className={`flex items-center gap-1.5 font-mono-tech text-[11px] tracking-[0.12em] uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded px-1 py-1 ${
                      isActive
                        ? "text-[#171412] font-semibold"
                        : "text-[#5F5A56] hover:text-[#171412]"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#171412]"
                        aria-hidden="true"
                      />
                    )}
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Pill CONTACT button matching reference */}
          <div className="hidden lg:flex items-center">
            <button
              type="button"
              onClick={() => scrollToSection("#contact")}
              className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full border border-[#171412]/20 bg-[#FBF9F5] hover:border-[#FF4829] transition-all duration-300 font-mono-tech text-[11px] font-medium uppercase tracking-[0.12em] text-[#171412] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
            >
              <span>CONTACT</span>
              <span className="w-8 h-8 rounded-full bg-[#FF4829] group-hover:bg-[#E03A1E] text-[#FBF9F5] flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSection("#contact")}
              className="inline-flex items-center gap-1.5 pl-3 pr-1 py-1 rounded-full border border-[#171412]/20 bg-[#FBF9F5] font-mono-tech text-[10px] font-medium uppercase tracking-[0.1em] text-[#171412] min-h-[38px]"
            >
              <span>CONTACT</span>
              <span className="w-6 h-6 rounded-full bg-[#FF4829] text-[#FBF9F5] flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-editorial-menu"
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-[#171412]/20 bg-[#FBF9F5] text-[#171412] hover:border-[#FF4829] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
            >
              {isOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-editorial-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-[#F6F4F0] hairline-b px-4 sm:px-6 pb-6 pt-2 shadow-[0_24px_48px_-20px_rgba(23,20,18,0.18)]"
          >
            <div className="flex flex-col divide-y divide-[#171412]/10">
              {allNav.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => scrollToSection(item.href)}
                    className="flex items-center justify-between py-3.5 text-left font-heading text-lg font-semibold text-[#171412] hover:text-[#FF4829] transition-colors min-h-[48px]"
                  >
                    <span className="flex items-center gap-2.5">
                      {isActive && (
                        <span
                          className="w-2 h-2 rounded-full bg-[#FF4829]"
                          aria-hidden="true"
                        />
                      )}
                      {item.name}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#5F5A56]"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#5F5A56] mt-4">
              VB · Founder of VRK Solutions
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;
