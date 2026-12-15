import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Download,
  Sprout,
  Calendar,
  ShoppingCart,
  Car,
  Home,
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  Globe,
  MessageSquare,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "@/components/Reveal";

type ProjectCategory =
  | "All"
  | "AI & Full-Stack"
  | "Freelancing"
  | "E-Commerce & Booking";

interface ProjectItem {
  id: string;
  index: string;
  icon: typeof Sprout;
  title: string;
  period: string;
  categories: ProjectCategory[];
  metric: string;
  description: string;
  highlights: string[];
  stack: string[];
}

const projects: ProjectItem[] = [
  {
    id: "ai-agrigold",
    index: "01",
    icon: Sprout,
    title: "AI AgriGold – AI-Powered Smart Farming Assistant",
    period: "Jan 2026 – Present",
    categories: ["AI & Full-Stack"],
    metric: "AI Disease Detection",
    description:
      "Developed a full-stack AI-powered farming platform that detects crop diseases from uploaded images, provides instant prevention methods, delivers daily weather updates, recommends suitable crops based on soil type, previous crop history, and land area, and displays nearby market prices to help farmers make data-driven decisions.",
    highlights: [
      "Image-based crop disease detection with instant prevention guidance",
      "Daily localized weather updates integrated via Weather API",
      "Smart crop recommendations using soil type, history, and land area",
      "Nearby market price tracking to support data-driven selling decisions",
    ],
    stack: [
      "React (Vite)",
      "MongoDB",
      "REST APIs",
      "AI Image Analysis",
      "Weather API",
      "Market Price API",
    ],
  },
  {
    id: "b2b-ecommerce",
    index: "02",
    icon: ShoppingCart,
    title: "B2B E-Commerce Platform (Admin & User Panels)",
    period: "Freelancing Project",
    categories: ["Freelancing", "E-Commerce & Booking"],
    metric: "10,000+ Daily Users",
    description:
      "A full-stack B2B e-commerce platform with two separate portals — a professional admin panel and a dedicated user panel — each with independent, role-based login. Currently supporting 10,000+ users per day, with traffic distributed across multiple servers to maintain high availability and consistent performance at that scale.",
    highlights: [
      "Dual portals with independent role-based authentication (Admin & User)",
      "Multi-server traffic distribution for high availability & reliability",
      "Currently powering 10,000+ active users per day",
      "Full REST API architecture backed by MongoDB",
    ],
    stack: [
      "React",
      "Node.js",
      "REST APIs",
      "Role-Based Auth",
      "Multi-Server Architecture",
      "MongoDB",
    ],
  },
  {
    id: "car-travels",
    index: "03",
    icon: Car,
    title: "Premium Car Travels — Fleet Booking Website",
    period: "Freelancing Project",
    categories: ["Freelancing", "E-Commerce & Booking"],
    metric: "Conversion-Focused UX",
    description:
      "A car rental and travel booking platform with a premium, polished UI/UX. Features an intuitive, conversion-focused user panel that lets customers browse and book vehicle fleets quickly, built to reflect a premium brand identity and improve booking completion rates.",
    highlights: [
      "Intuitive fleet browsing and streamlined booking flow",
      "Polished, responsive UI/UX tailored to a premium brand identity",
      "Built to reduce friction and improve booking completion rates",
      "Integrated payment flow ready for real customer bookings",
    ],
    stack: [
      "React",
      "Tailwind CSS",
      "Booking Flow",
      "Responsive UI",
      "Payment Integration",
    ],
  },
  {
    id: "real-estate",
    index: "04",
    icon: Home,
    title: "Real Estate Listings Website",
    period: "Freelancing Project",
    categories: ["Freelancing", "E-Commerce & Booking"],
    metric: "Full Admin CMS",
    description:
      "A property listings platform with an attractive, user-friendly front end for browsing homes, paired with a professional admin panel for full property management — adding, updating, and removing listings and handling day-to-day site administration.",
    highlights: [
      "Clean, responsive storefront for effortless property discovery",
      "Full CRUD admin dashboard to add, edit, and remove listings",
      "Fast property search and organized listing management",
      "Designed for day-to-day real estate administration",
    ],
    stack: [
      "React",
      "Admin Dashboard",
      "CRUD Operations",
      "Property Search",
      "Responsive Design",
    ],
  },
  {
    id: "vrk-education-platform",
    index: "05",
    icon: GraduationCap,
    title: "VRK Solutions: AI-Powered Education Platform",
    period: "2026 – Present",
    categories: ["AI & Full-Stack"],
    metric: "65% Shorter Study Material",
    description:
      "Built a full-stack learning platform spanning primary through degree-level curriculum, with an AI summarization layer that shortens study material by 65%.",
    highlights: [
      "Full-stack curriculum coverage from primary through degree level",
      "AI summarization layer shortening study material by 65%",
      "Powered by React, Node.js, Supabase, and Python",
      "Built and maintained end-to-end under VRK Solutions",
    ],
    stack: ["React", "Node.js", "Supabase", "Python"],
  },
  {
    id: "personal-portfolio",
    index: "06",
    icon: Globe,
    title: "Personal Portfolio: Responsive Developer Showcase",
    period: "vineelbavisetti.in",
    categories: ["AI & Full-Stack"],
    metric: "100/100 Lighthouse Score",
    description:
      "Designed and deployed a responsive developer portfolio with a 100/100 Lighthouse performance score.",
    highlights: [
      "100/100 Lighthouse performance score across representative tests",
      "Editorial light-theme design with responsive desktop & mobile layouts",
      "Built with React and TypeScript for speed and maintainability",
    ],
    stack: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "chatcode",
    index: "07",
    icon: MessageSquare,
    title: "ChatCode: Real-Time Chat Application",
    period: "Full-Stack Project",
    categories: ["AI & Full-Stack"],
    metric: "WebRTC Voice & Video",
    description:
      "Architected a real-time chat app with one-on-one and group messaging, WebRTC voice/video calls, presence indicators, and read receipts.",
    highlights: [
      "One-on-one and group messaging synced via Supabase Realtime",
      "Live WebRTC voice and video calling support",
      "Real-time presence indicators and read receipts",
    ],
    stack: ["React", "Supabase Realtime", "WebRTC", "Tailwind CSS"],
  },
];

const categories: ProjectCategory[] = [
  "All",
  "AI & Full-Stack",
  "Freelancing",
  "E-Commerce & Booking",
];

const Portfolio = () => {
  const { toast } = useToast();
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Vineel_Bavisetti_Resume.pdf";
    link.download = "Vineel_Bavisetti_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({
      title: "Resume Downloaded",
      description:
        "Thanks for your interest! My updated resume has been downloaded.",
    });
  };

  return (
    <section
      id="portfolio"
      className="relative py-20 md:py-28 bg-[#EFE9DF]/45 text-[#171412] hairline-b"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-10 hairline-b">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF4829] block mb-3">
              02 / SELECTED WORK
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#171412] leading-[1.05]">
              Featured <span className="text-[#FF4829]">Projects</span>
            </h2>
            <p className="text-base sm:text-lg text-[#5F5A56] mt-4">
              A selection of full-stack projects and freelancing work I've designed and built.
            </p>
          </div>

          <Button
            variant="default"
            size="lg"
            onClick={handleDownloadResume}
            className="w-full sm:w-auto self-start lg:self-end"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download Resume
          </Button>
        </Reveal>

        {/* Framer Motion Category Filter Tabs */}
        <Reveal
          delay={60}
          className="flex flex-wrap items-center gap-2 mb-10"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            const count =
              cat === "All"
                ? projects.length
                : projects.filter((p) => p.categories.includes(cat)).length;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`relative px-4 py-2.5 min-h-[44px] rounded-full font-mono-tech text-xs uppercase tracking-[0.08em] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] ${
                  isActive
                    ? "text-[#FBF9F5] border-transparent"
                    : "text-[#171412] border-[#171412]/15 bg-[#FBF9F5] hover:border-[#FF4829]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#171412]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  <span>{cat}</span>
                  <span
                    className={`text-[10px] ${
                      isActive ? "text-[#FF4829]" : "text-[#5F5A56]"
                    }`}
                  >
                    0{count}
                  </span>
                </span>
              </button>
            );
          })}
        </Reveal>

        {/* Editorial Project Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {filteredProjects.map((project, idx) => {
            const Icon = project.icon;
            return (
              <Reveal key={project.id} delay={idx * 70} variant="scale">
                <article
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  aria-label={`View details for ${project.title}`}
                  className="editorial-card group rounded-2xl p-6 sm:p-8 h-full flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                >
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <span className="font-display-poster text-2xl sm:text-3xl text-[#FF4829]">
                        {project.index}
                      </span>
                      <span className="w-10 h-10 rounded-full bg-[#EFE9DF] text-[#171412] flex items-center justify-center group-hover:bg-[#FF4829] group-hover:text-[#FBF9F5] transition-colors duration-300">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                    </div>

                    <span className="w-10 h-10 rounded-full border border-[#171412]/15 bg-[#F6F4F0] text-[#171412] flex items-center justify-center group-hover:bg-[#FF4829] group-hover:text-[#FBF9F5] group-hover:border-[#FF4829] transition-all duration-300">
                      <ArrowUpRight
                        className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  {/* Period & Metric */}
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#5F5A56]">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {project.period}
                    </span>
                    <span className="text-[#171412]/25" aria-hidden="true">
                      •
                    </span>
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#FF4829] font-medium">
                      {project.metric}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#171412] leading-snug mb-3 group-hover:text-[#FF4829] transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-[15px] text-[#5F5A56] leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>

                  {/* Stack */}
                  <div className="pt-5 hairline-t flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[#F6F4F0] border border-[#171412]/10 text-[#171412]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <Reveal delay={100} className="text-center mt-14">
          <p className="text-base text-[#5F5A56] mb-5">
            Interested in collaborating or want to see more of my work?
          </p>
          <Button
            variant="hero"
            size="lg"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Let's Work Together
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Button>
        </Reveal>
      </div>

      {/* Light Editorial Project Detail Modal */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <DialogContent className="sm:max-w-2xl bg-[#FBF9F5] text-[#171412] border border-[#171412]/15 rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-[0_32px_70px_-20px_rgba(23,20,18,0.28)]">
          {selectedProject && (() => {
            const Icon = selectedProject.icon;
            return (
              <div className="space-y-6">
                <DialogHeader className="text-left space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="font-display-poster text-2xl text-[#FF4829]">
                      {selectedProject.index}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-[#EFE9DF] text-[#171412] flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-tech text-xs text-[#5F5A56] ml-auto">
                      {selectedProject.period}
                    </span>
                  </div>
                  <DialogTitle className="font-heading text-2xl font-bold text-[#171412] leading-snug">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription className="text-sm sm:text-base text-[#5F5A56] leading-relaxed">
                    {selectedProject.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="rounded-xl bg-[#EFE9DF]/70 border border-[#171412]/10 p-5">
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#FF4829] font-semibold mb-3">
                    Key Highlights — {selectedProject.metric}
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#171412]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#FF4829] flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#5F5A56] mb-2.5">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-xs px-3 py-1.5 rounded-full bg-[#F6F4F0] border border-[#171412]/12 text-[#171412]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row gap-3 pt-4 hairline-t">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedProject(null)}
                    className="sm:w-auto"
                  >
                    Close
                  </Button>
                  <Button
                    variant="hero"
                    className="flex-1"
                    onClick={() => {
                      setSelectedProject(null);
                      setTimeout(() => {
                        document
                          .getElementById("contact")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }, 150);
                    }}
                  >
                    Build Something Similar
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            );
          })()}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Portfolio;
