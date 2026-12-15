import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  FileText,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

gsap.registerPlugin(ScrollTrigger);

const craftNotes = [
  {
    id: "01",
    heading: "Hello there,",
    body: "Building reliable AI-powered platforms and modern full-stack web experiences through VRK Solutions.",
  },
  {
    id: "02",
    heading: "On Engineering,",
    body: "From AI AgriGold crop intelligence to multi-server B2B commerce serving 10,000+ daily users.",
  },
  {
    id: "03",
    heading: "On Learning,",
    body: "Diploma in Computer Engineering (CME) at KIET — constantly exploring AI systems and clean architecture.",
  },
  {
    id: "04",
    heading: "On Craft,",
    body: "Every interface should feel effortless on mobile, accessible by keyboard, and built for real impact.",
  },
];

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const [noteIdx, setNoteIdx] = useState(0);
  const { toast } = useToast();

  // Gentle auto-cycle editorial note card (pauses under reduced motion)
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setNoteIdx((prev) => (prev + 1) % craftNotes.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  // GSAP Entrance & ScrollTrigger Scrub Parallax (starts legible, smooth motion)
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        gsap.from(".hero-desk-word-1", {
          y: 26,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
        });
        gsap.from(".hero-desk-word-2", {
          y: 30,
          duration: 0.65,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });
        gsap.from(".hero-desk-portrait", {
          y: 28,
          scale: 0.985,
          duration: 0.75,
          delay: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        });
        gsap.from(".hero-desk-meta", {
          y: 16,
          duration: 0.55,
          stagger: 0.06,
          delay: 0.14,
          ease: "power2.out",
          clearProps: "transform",
        });
        gsap.from(".hero-desk-card", {
          y: 20,
          duration: 0.6,
          stagger: 0.1,
          delay: 0.18,
          ease: "power3.out",
          clearProps: "transform",
        });

        // Deterministic ScrollTrigger parallax (stops when scroll stops, reverses on scroll up)
        gsap.to(".hero-desk-word-1", {
          xPercent: -3.5,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero-desk-word-2", {
          xPercent: 3.5,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(".hero-desk-portrait", {
          y: 34,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.from(".hero-mob-el", {
          y: 18,
          duration: 0.55,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        });

        // Smooth continuous floating motion on mobile hero portrait
        gsap.to(".hero-mob-portrait-img", {
          y: -10,
          scale: 1.025,
          rotation: 0.8,
          duration: 3.1,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });

        // Scroll-linked parallax drift on mobile hero portrait container
        gsap.to(".hero-mob-portrait-frame", {
          y: 26,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  // Bounded pointer parallax on desktop fine pointer only
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!portraitRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(portraitRef.current, {
      x: nx * 14,
      y: ny * 8,
      duration: 0.6,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    if (!portraitRef.current) return;
    gsap.to(portraitRef.current, {
      x: 0,
      y: 0,
      duration: 0.65,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Vineel_Bavisetti_Resume.pdf";
    link.download = "Vineel_Bavisetti_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({
      title: "Resume Downloaded",
      description: "Thanks for your interest! My updated resume has been downloaded.",
    });
  };

  const currentNote = craftNotes[noteIdx];

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-[#F6F4F0] text-[#171412] pt-[74px] overflow-x-clip hairline-b"
    >
      {/* Desktop & Laptop Poster Hero (lg+) */}
      <div className="hidden lg:block max-w-[1440px] mx-auto px-8 xl:px-12 relative min-h-[calc(100svh-74px)] max-h-[900px]">
        {/* Monumental Layered Typography */}
        <div
          className="relative z-10 pt-5 xl:pt-7 select-none pointer-events-none"
          aria-hidden="true"
        >
          <div className="hero-desk-word-1 font-display-poster uppercase text-[#FF4829] text-[clamp(8.5rem,16.8vw,16.2rem)] leading-[0.83] tracking-[-0.045em] whitespace-nowrap">
            VINEEL
          </div>
          <div className="hero-desk-word-2 font-display-poster uppercase text-[#171412] text-[clamp(7rem,13.6vw,13.2rem)] leading-[0.84] tracking-[-0.045em] text-right whitespace-nowrap -mt-1 xl:-mt-2 pr-1">
            BAVISETTI
          </div>
        </div>

        {/* Top-Right Sand Showcase Card (Matching Reference Position) */}
        <button
          type="button"
          onClick={() =>
            document
              .getElementById("portfolio")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          aria-label="Explore featured projects including AI AgriGold"
          className="hero-desk-card group absolute top-6 xl:top-8 right-8 xl:right-12 z-20 w-[290px] xl:w-[345px] h-[175px] xl:h-[205px] rounded-[20px] sand-card flex items-center justify-center p-5 transition-all duration-300 hover:shadow-[0_22px_50px_-18px_rgba(23,20,18,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
        >
          {/* Tilted Miniature Book/Project Dossier */}
          <div
            className="w-[104px] xl:w-[116px] h-[136px] xl:h-[152px] rounded-md bg-[#FBF9F5] border border-[#171412]/10 shadow-[10px_14px_24px_-8px_rgba(23,20,18,0.22)] flex flex-col justify-between p-3 text-left transition-transform duration-500 group-hover:-rotate-3 group-hover:-translate-y-1"
            style={{ transform: "perspective(600px) rotateY(-12deg)" }}
          >
            <div>
              <span className="font-mono-tech text-[8px] uppercase tracking-[0.14em] text-[#FF4829] block">
                VRK SOLUTIONS
              </span>
              <p className="font-display-poster text-[13px] leading-[1.05] text-[#171412] mt-1 uppercase">
                AI
                <br />
                AGRIGOLD
              </p>
            </div>
            {/* Clean Geometric Sun/Arch Motif */}
            <div className="w-full h-11 rounded-sm bg-[#FF4829]/15 relative overflow-hidden">
              <div className="w-11 h-11 rounded-full bg-[#FF4829]/75 absolute -bottom-5 left-1/2 -translate-x-1/2" />
              <div className="w-full h-[2px] bg-[#FBF9F5]/80 absolute bottom-2.5" />
            </div>
            <span className="font-mono-tech text-[7px] uppercase tracking-[0.12em] text-[#5F5A56]">
              VINEEL BAVISETTI
            </span>
          </div>

          {/* Floating Circular Vermilion Action Badge */}
          <span className="absolute -bottom-3.5 right-4 w-9 h-9 rounded-full bg-[#FF4829] group-hover:bg-[#E03A1E] text-[#FBF9F5] flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(255,72,41,0.5)] transition-transform duration-300 group-hover:scale-110">
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </button>

        {/* Lower Editorial Grid */}
        <div className="grid grid-cols-12 items-end relative z-20 -mt-12 xl:-mt-14 pb-0">
          {/* Accessible H1 for Screen Readers */}
          <h1 className="sr-only">
            Vineel Bavisetti — Full-Stack Developer, AI Innovator, and Founder of VRK Solutions
          </h1>

          {/* Left Editorial Info Column */}
          <div className="col-span-3 xl:col-span-3 pb-10 xl:pb-14 pr-2 space-y-4">
            <p className="hero-desk-meta font-mono-tech text-[10.5px] xl:text-[11px] uppercase tracking-[0.12em] leading-relaxed text-[#171412] font-medium">
              FOUNDER OF VRK SOLUTIONS <span className="text-[#FF4829]">/</span>
              <br />
              AI &amp; WEB DEVELOPER
            </p>

            <p className="hero-desk-meta font-heading text-xl xl:text-[26px] font-semibold text-[#171412] leading-[1.2] tracking-[-0.025em]">
              Exploring AI, Creating Web Experiences
            </p>

            <div
              className="hero-desk-meta w-12 h-[2px] bg-[#FF4829]"
              aria-hidden="true"
            />

            <p className="hero-desk-meta text-[13.5px] xl:text-[14.5px] text-[#5F5A56] leading-[1.6]">
              A passionate Computer Engineering student at KIET Group of Institutions, specializing in AI technologies and modern web development.
            </p>

            {/* Compact 2x2 Social & Resume Links */}
            <div className="hero-desk-meta grid grid-cols-2 gap-x-3 gap-y-2.5 pt-2">
              <a
                href="https://github.com/bavisettivineel-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#171412] hover:text-[#FF4829] transition-colors"
              >
                <Github className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/vineel-bavisetti"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#171412] hover:text-[#FF4829] transition-colors"
              >
                <Linkedin
                  className="w-4 h-4 flex-shrink-0 text-[#0A66C2]"
                  aria-hidden="true"
                />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:vineelbavisettiwork@gmail.com"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#171412] hover:text-[#FF4829] transition-colors"
              >
                <Mail
                  className="w-4 h-4 flex-shrink-0 text-[#FF4829]"
                  aria-hidden="true"
                />
                <span>Email</span>
              </a>
              <button
                type="button"
                onClick={handleDownloadResume}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#171412] hover:text-[#FF4829] transition-colors text-left"
              >
                <FileText
                  className="w-4 h-4 flex-shrink-0 text-[#FF4829]"
                  aria-hidden="true"
                />
                <span>Resume</span>
              </button>
            </div>
          </div>

          {/* Center Spacer for Portrait Anchor */}
          <div className="col-span-4 xl:col-span-4 h-[1px]" aria-hidden="true" />

          {/* Bottom-Right Rotated Editorial Note Card */}
          <div className="col-span-5 xl:col-span-5 pb-10 xl:pb-12 pl-4 xl:pl-10 flex justify-end">
            <button
              type="button"
              onClick={() => setNoteIdx((prev) => (prev + 1) % craftNotes.length)}
              aria-label={`Read next editorial note (currently ${currentNote.id} of 04)`}
              className="hero-desk-card w-full max-w-[460px] text-left bg-[#FBF9F5] border border-[#171412]/10 rounded-lg p-6 xl:p-7 paper-note-shadow -rotate-[1.6deg] hover:rotate-0 transition-transform duration-500 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
            >
              {/* Circular VB Stamp Seal */}
              <span
                className="absolute top-4 right-5 w-14 h-14 rounded-full border border-[#FF4829]/35 flex items-center justify-center font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#FF4829]/70 rotate-12 select-none"
                aria-hidden="true"
              >
                VB
              </span>

              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#5F5A56] mb-3">
                NOTE ON AI &amp; CRAFT
              </p>

              <p className="font-mono-tech text-[14px] xl:text-[15.5px] leading-[1.65] text-[#171412] min-h-[82px] pr-12">
                {currentNote.heading}
                <br />
                {currentNote.body}
              </p>

              <div className="flex items-center justify-between pt-4 mt-2 border-t border-[#171412]/10">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#5F5A56]">
                  NOTE {currentNote.id} / 0{craftNotes.length}
                </span>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#FF4829]">
                  Tap for next →
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Alpha-Matted Cutout Portrait (Anchored Bottom Center-Left, z-30) */}
        <div
          ref={portraitRef}
          className="hero-desk-portrait pointer-events-none select-none absolute bottom-0 left-[23%] xl:left-[26%] z-30 w-[340px] xl:w-[410px] flex items-end justify-center"
        >
          <picture>
            <source
              srcSet="/images/vineel-portrait-cutout.webp"
              type="image/webp"
            />
            <img
              src="/images/vineel-portrait-cutout.png"
              alt="Vineel Bavisetti — Founder of VRK Solutions"
              width={705}
              height={1020}
              className="w-full h-auto max-h-[calc(100svh-120px)] max-w-[410px] object-contain object-bottom drop-shadow-[0_24px_36px_rgba(23,20,18,0.18)]"
            />
          </picture>
        </div>
      </div>

      {/* Mobile & Tablet Responsive Poster Hero (< lg) — ZERO Overflow */}
      <div className="lg:hidden w-full max-w-[768px] mx-auto px-4 sm:px-6 pt-5 pb-12 space-y-6 overflow-x-hidden">
        <div className="hero-mob-el text-center select-none w-full">
          <div className="font-display-poster uppercase text-[#FF4829] text-[clamp(2.8rem,15.5vw,6.4rem)] leading-[0.86] tracking-[-0.04em]">
            VINEEL
          </div>
          <div className="font-display-poster uppercase text-[#171412] text-[clamp(2.1rem,11.8vw,5.2rem)] leading-[0.88] tracking-[-0.04em] -mt-0.5">
            BAVISETTI
          </div>
        </div>

        {/* Portrait on Warm Sand Editorial Arch with Mobile Motion */}
        <div className="hero-mob-el hero-mob-portrait-frame mx-auto max-w-[290px] sm:max-w-[340px] rounded-2xl sand-card px-4 pt-6 flex items-end justify-center overflow-hidden will-change-transform">
          <picture className="hero-mob-portrait-img w-full flex items-end justify-center will-change-transform">
            <source
              srcSet="/images/vineel-portrait-cutout.webp"
              type="image/webp"
            />
            <img
              src="/images/vineel-portrait-cutout.png"
              alt="Vineel Bavisetti — Founder of VRK Solutions"
              width={705}
              height={1020}
              className="w-full h-auto max-h-[380px] object-contain object-bottom drop-shadow-[0_18px_28px_rgba(23,20,18,0.16)]"
            />
          </picture>
        </div>

        {/* Editorial Copy */}
        <div className="text-center space-y-4">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#171412] font-medium">
            FOUNDER OF VRK SOLUTIONS{" "}
            <span className="text-[#FF4829]">/</span> AI &amp; WEB DEVELOPER
          </p>

          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#171412] leading-tight">
            Exploring AI, Creating Web Experiences
          </h2>

          <div
            className="w-12 h-[2px] bg-[#FF4829] mx-auto"
            aria-hidden="true"
          />

          <p className="text-sm sm:text-base text-[#5F5A56] leading-relaxed max-w-md mx-auto">
            A passionate Computer Engineering student at KIET Group of Institutions, specializing in AI technologies and modern web development.
          </p>

          {/* Actions Row */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            <a
              href="https://github.com/bavisettivineel-tech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full bg-[#FBF9F5] border border-[#171412]/15 text-xs font-medium text-[#171412] hover:border-[#FF4829]"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/vineel-bavisetti"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full bg-[#FBF9F5] border border-[#171412]/15 text-xs font-medium text-[#171412] hover:border-[#FF4829]"
            >
              <Linkedin className="w-4 h-4 text-[#0A66C2]" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href="mailto:vineelbavisettiwork@gmail.com"
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full bg-[#FBF9F5] border border-[#171412]/15 text-xs font-medium text-[#171412] hover:border-[#FF4829]"
            >
              <Mail className="w-4 h-4 text-[#FF4829]" aria-hidden="true" />
              Email
            </a>
            <button
              type="button"
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-2 px-4 min-h-[44px] rounded-full bg-[#171412] text-xs font-medium text-[#FBF9F5] hover:bg-[#FF4829] transition-colors"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              Resume
            </button>
          </div>
        </div>

        {/* Compact Note Card */}
        <button
          type="button"
          onClick={() => setNoteIdx((prev) => (prev + 1) % craftNotes.length)}
          className="w-full text-left bg-[#FBF9F5] border border-[#171412]/10 rounded-xl p-5 paper-note-shadow"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#5F5A56]">
              NOTE ON AI &amp; CRAFT
            </span>
            <span className="font-mono-tech text-[10px] text-[#FF4829]">
              {currentNote.id} / 0{craftNotes.length}
            </span>
          </div>
          <p className="font-mono-tech text-xs sm:text-sm text-[#171412] leading-relaxed">
            {currentNote.heading} {currentNote.body}
          </p>
        </button>
      </div>
    </section>
  );
};

export default Hero;
