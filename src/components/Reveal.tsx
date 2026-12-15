import { useEffect, useRef, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "left" | "right" | "scale";
}

export const Reveal = ({
  children,
  className,
  delay = 0,
  variant = "up",
}: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      gsap.set(el, { opacity: 1, x: 0, y: 0, scale: 1 });
      return;
    }

    const fromVars =
      variant === "left"
        ? { x: -28, y: 0, scale: 1 }
        : variant === "right"
          ? { x: 28, y: 0, scale: 1 }
          : variant === "scale"
            ? { x: 0, y: 20, scale: 0.96 }
            : { x: 0, y: 26, scale: 1 };

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, ...fromVars },
        {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.7,
          delay: delay / 1000,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, variant]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
};
