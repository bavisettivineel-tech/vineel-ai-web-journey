import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface VBSplashProps {
  onComplete: () => void;
}

const SESSION_KEY = "vb_portfolio_splash_seen";

const VBSplash = ({ onComplete }: VBSplashProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    // Respect reduced motion & once-per-session rule
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const alreadySeen = (() => {
      try {
        return sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {
        return false;
      }
    })();

    if (prefersReduced || alreadySeen) {
      onComplete();
      return;
    }

    setShouldRender(true);

    // Fail-open safety timeout (never blocks content even if GSAP stalls)
    const safetyTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // ignore storage errors
      }
      setShouldRender(false);
      onComplete();
    }, 2000);

    const ctx = gsap.context(() => {
      const strokes = containerRef.current?.querySelectorAll(".vb-stroke");
      if (strokes) {
        strokes.forEach((node) => {
          const el = node as SVGPathElement;
          const length = el.getTotalLength();
          gsap.set(el, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(safetyTimer);
          try {
            sessionStorage.setItem(SESSION_KEY, "1");
          } catch {
            // ignore storage errors
          }
          setShouldRender(false);
          onComplete();
        },
      });

      tl.to(".vb-stroke", {
        strokeDashoffset: 0,
        duration: 0.58,
        stagger: 0.14,
        ease: "power3.inOut",
      })
        .fromTo(
          ".vb-dot",
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(2)" },
          "-=0.18"
        )
        .fromTo(
          ".vb-wordmark",
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" },
          "-=0.18"
        )
        .to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 0.52,
            ease: "power4.inOut",
          },
          "+=0.12"
        );
    }, containerRef);

    return () => {
      window.clearTimeout(safetyTimer);
      ctx.revert();
    };
  }, [onComplete]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setShouldRender(false);
    onComplete();
  };

  if (!shouldRender) return null;

  return (
    <div
      ref={containerRef}
      role="status"
      aria-label="Loading Vineel Bavisetti portfolio"
      className="fixed inset-0 z-[999] bg-[#F6F4F0] flex flex-col items-center justify-center px-6"
    >
      <div className="flex flex-col items-center gap-6">
        {/* Vector VB Monogram */}
        <svg
          width="132"
          height="84"
          viewBox="0 0 132 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* V */}
          <path
            className="vb-stroke"
            d="M10 14 L38 70 L66 14"
            stroke="#FF4829"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* B */}
          <path
            className="vb-stroke"
            d="M78 14 V70 M78 14 H103 C114 14 120 20 120 28 C120 35 114 41 103 41 H78 M78 41 H106 C117 41 124 47 124 55.5 C124 64 117 70 106 70 H78"
            stroke="#171412"
            strokeWidth="9.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            className="vb-dot"
            cx="124"
            cy="14"
            r="5"
            fill="#FF4829"
          />
        </svg>

        <div className="vb-wordmark text-center space-y-1.5">
          <p className="font-display-poster text-lg sm:text-xl uppercase tracking-[0.18em] text-[#171412]">
            Vineel Bavisetti
          </p>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5F5A56]">
            Founder · VRK Solutions
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute bottom-8 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#5F5A56] hover:text-[#FF4829] transition-colors px-4 py-2 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded-full"
      >
        Skip Intro
      </button>
    </div>
  );
};

export default VBSplash;
