import {
  Building2,
  Briefcase,
  GraduationCap,
  Lightbulb,
  Palette,
  Target,
  Users,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";

const experienceTimeline = [
  {
    index: "01",
    role: "Founder & Full Stack Developer",
    org: "VRK Solutions (Freelance) • 2026 – Present",
    tag: "Venture Leadership",
    description:
      "Own end-to-end delivery of client web applications: requirements, architecture, development, testing, deployment, and post-launch maintenance using React, Node.js, Supabase, and Tailwind CSS.",
    icon: Building2,
    featured: true,
  },
  {
    index: "02",
    role: "Full Stack Developer",
    org: "Anuverse Studios • Q3 – Q4 2025",
    tag: "Full-Stack Role",
    description:
      "Built and deployed 2 production web apps (React, TypeScript, Node.js) cutting deploy time by ~30% and page load time by ~25%. Migrated auth to Supabase (zero auth bugs within one sprint) and built a Tailwind component library reducing styling inconsistencies by ~80%.",
    icon: Briefcase,
    featured: false,
  },
  {
    index: "03",
    role: "Editor, Thumbnail Designer & AI Tools Researcher",
    org: "X-Factor Company • Founded by Rajesh Adapa",
    tag: "Creative & Research",
    description:
      "Working on creative content, visual design, and researching AI tools to enhance company operations and client solutions.",
    icon: Palette,
    featured: false,
  },
  {
    index: "04",
    role: "Python Developer Intern",
    org: "CodAlpha • Internship Program",
    tag: "Internship",
    description:
      "Built 3 standalone Python applications with OOP and efficient data structures, passing 100% of test cases on first review and cutting script execution time by 40%.",
    icon: Briefcase,
    featured: false,
  },
  {
    index: "05",
    role: "Python Developer Intern",
    org: "CodSoft • Internship Program",
    tag: "Internship",
    description:
      "Delivered 5 real-world Python projects from spec to completion with zero critical defects, including a CLI inventory tool that cut simulated manual processing time by 60%.",
    icon: Briefcase,
    featured: false,
  },
];

const qualities = [
  { label: "Curious Learner", icon: Lightbulb },
  { label: "Team Player", icon: Users },
  { label: "Problem Solver", icon: Target },
];

const stats = [
  { value: 3, suffix: "+", label: "Years Exploring" },
  { value: 5, suffix: "+", label: "Core Technologies" },
  { value: 18, suffix: "+", label: "Major Projects" },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative py-20 md:py-28 bg-[#F6F4F0] text-[#171412] hairline-b"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <Reveal className="grid lg:grid-cols-12 gap-6 items-end pb-10 mb-12 hairline-b">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF4829] block mb-3">
              01 / ABOUT ME
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#171412] leading-[1.05]">
              Builder, Learner &amp;{" "}
              <span className="text-[#FF4829]">Founder</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#5F5A56] leading-relaxed">
              A driven student passionate about AI technologies and web development, currently pursuing Computer Engineering at KIET Group of Institutions.
            </p>
          </div>
        </Reveal>

        {/* Stats Strip */}
        <Reveal delay={60} className="grid grid-cols-3 gap-4 sm:gap-6 mb-14">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-5 sm:p-7 rounded-2xl bg-[#FBF9F5] border border-[#171412]/10"
            >
              <div className="font-display-poster text-3xl sm:text-5xl text-[#FF4829] leading-none">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <p className="font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.12em] text-[#5F5A56] mt-2.5">
                {stat.label}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Main Editorial Split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Bio & Education */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal variant="left">
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EFE9DF] border border-[#171412]/10 font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#171412]">
                  <Building2
                    className="w-3.5 h-3.5 text-[#FF4829]"
                    aria-hidden="true"
                  />
                  Founder of VRK Solutions
                </div>

                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#5F5A56] mb-1">
                    Full Name
                  </p>
                  <h3 className="font-heading text-2xl font-bold text-[#171412] leading-snug">
                    Bavisetti Veera Ramakrishna Jogiyya
                  </h3>
                </div>

                <div className="space-y-4 text-[15px] sm:text-base text-[#5F5A56] leading-[1.7]">
                  <p>
                    I'm the{" "}
                    <strong className="text-[#171412] font-semibold">
                      Founder of VRK Solutions
                    </strong>{" "}
                    and a passionate student driven by curiosity in AI technologies and web development. Currently pursuing a Diploma in Computer Engineering (CME) at KIET Group of Institutions, I'm a proactive learner who believes in continuous growth and innovation.
                  </p>
                  <p>
                    I work as an editor, thumbnail designer, and AI tools researcher for X-Factor Company, founded by Rajesh Adapa. This role has enhanced my technical skills while providing valuable teamwork experience.
                  </p>
                  <p>
                    My goal is to transition into freelancing in the future, offering innovative and impactful tech solutions to clients worldwide.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {qualities.map(({ label, icon: Icon }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FBF9F5] border border-[#171412]/15 text-xs font-medium text-[#171412]"
                    >
                      <Icon
                        className="w-3.5 h-3.5 text-[#FF4829]"
                        aria-hidden="true"
                      />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Education Dossier */}
            <Reveal variant="left" delay={100}>
              <div className="rounded-2xl bg-[#EFE9DF] border border-[#171412]/10 p-6 sm:p-7 space-y-5">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-[#FBF9F5] border border-[#171412]/10 flex items-center justify-center text-[#FF4829]">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h4 className="font-heading text-xl font-bold text-[#171412]">
                    Education
                  </h4>
                </div>

                <div className="space-y-4 divide-y divide-[#171412]/10">
                  <div className="pt-1">
                    <h5 className="font-semibold text-[#171412] text-sm sm:text-base">
                      Diploma in Computer Engineering (CME)
                    </h5>
                    <p className="font-mono-tech text-xs text-[#5F5A56] mt-1">
                      KIET Group of Institutions · 1st Year
                    </p>
                  </div>
                  <div className="pt-4">
                    <h5 className="font-semibold text-[#171412] text-sm sm:text-base">
                      10th Grade
                    </h5>
                    <p className="font-mono-tech text-xs text-[#5F5A56] mt-1">
                      Completed with 65%
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Editorial Experience Ledger */}
          <div className="lg:col-span-7 space-y-8">
            <Reveal variant="right">
              <div className="rounded-2xl bg-[#FBF9F5] border border-[#171412]/10 overflow-hidden">
                <div className="flex items-center justify-between px-6 sm:px-8 py-5 hairline-b bg-[#FBF9F5]">
                  <h4 className="font-heading text-xl font-bold text-[#171412]">
                    Experience &amp; Leadership
                  </h4>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#5F5A56]">
                    05 ROLES
                  </span>
                </div>

                <div className="divide-y divide-[#171412]/10">
                  {experienceTimeline.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.index}
                        className={`p-6 sm:p-7 transition-colors duration-250 hover:bg-[#EFE9DF]/50 ${
                          item.featured ? "bg-[#FF4829]/[0.035]" : ""
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <span
                            className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border ${
                              item.featured
                                ? "bg-[#FF4829] text-[#FBF9F5] border-transparent"
                                : "bg-[#F6F4F0] text-[#171412] border-[#171412]/15"
                            }`}
                          >
                            <Icon className="w-4 h-4" aria-hidden="true" />
                          </span>

                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <h5 className="font-heading text-base sm:text-lg font-bold text-[#171412]">
                                {item.role}
                              </h5>
                              <span
                                className={`font-mono-tech text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border ${
                                  item.featured
                                    ? "bg-[#FF4829] text-[#FBF9F5] border-transparent"
                                    : "bg-[#F6F4F0] text-[#5F5A56] border-[#171412]/12"
                                }`}
                              >
                                {item.tag}
                              </span>
                            </div>
                            <p className="font-mono-tech text-xs text-[#FF4829] mb-2">
                              {item.org}
                            </p>
                            <p className="text-sm text-[#5F5A56] leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Future Goals Statement Card (Light Sand) */}
            <Reveal variant="right" delay={120}>
              <div className="rounded-2xl bg-[#EFE9DF] border border-[#171412]/12 p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5">
                <span className="w-12 h-12 rounded-full bg-[#FF4829] text-[#FBF9F5] flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF4829] block mb-1">
                    DIRECTION
                  </span>
                  <h4 className="font-heading text-xl font-bold text-[#171412] mb-2">
                    Future Goals
                  </h4>
                  <p className="text-sm sm:text-base text-[#5F5A56] leading-relaxed">
                    Transitioning into freelancing and scaling VRK Solutions to offer innovative and impactful tech solutions, leveraging my skills in AI and web development to help businesses grow and succeed.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
