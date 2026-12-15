import {
  BookOpen,
  Code,
  Compass,
  Database,
  Languages,
  Lightbulb,
  Palette,
  Search,
  Server,
  Users,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const skillCategories = [
  {
    index: "01",
    label: "Frontend",
    icon: Code,
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Flutter",
      "Vite",
    ],
  },
  {
    index: "02",
    label: "Backend",
    icon: Server,
    items: [
      "Node.js",
      "Express.js",
      "REST API Design",
      "Authentication",
      "Authorization",
      "Server-side Logic",
    ],
  },
  {
    index: "03",
    label: "Database",
    icon: Database,
    items: [
      "PostgreSQL (Supabase)",
      "MongoDB",
      "SQL",
      "Database Schema Design",
    ],
  },
  {
    index: "04",
    label: "Languages",
    icon: Languages,
    items: ["Python", "JavaScript", "TypeScript", "Java", "Dart", "SQL"],
  },
  {
    index: "05",
    label: "Tools & Cloud",
    icon: Wrench,
    items: [
      "Git",
      "GitHub",
      "Vercel",
      "Netlify",
      "AWS",
      "Testing",
      "CI/CD",
      "Agile/Scrum",
      "Deployment",
      "Responsive Design",
      "API Integration",
    ],
  },
];

const softSkills = [
  { name: "Problem Solving", icon: Lightbulb },
  { name: "Teamwork", icon: Users },
  { name: "Creativity", icon: Palette },
  { name: "Research", icon: Search },
  { name: "Communication", icon: Users },
  { name: "Critical Thinking", icon: Compass },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative py-20 md:py-28 bg-[#F6F4F0] text-[#171412] hairline-b"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <Reveal className="grid lg:grid-cols-12 gap-6 items-end pb-10 mb-4 hairline-b">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF4829] block mb-3">
              03 / CAPABILITIES
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#171412] leading-[1.05]">
              Technical <span className="text-[#FF4829]">Skills</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#5F5A56] leading-relaxed">
              A blend of technical expertise and soft skills that drive innovation and collaboration.
            </p>
          </div>
        </Reveal>

        {/* Swiss Editorial Ledger Rows */}
        <div className="divide-y divide-[#171412]/12 hairline-b mb-14">
          {skillCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Reveal key={cat.label} delay={idx * 60}>
                <div className="py-7 sm:py-8 grid md:grid-cols-12 gap-5 items-center group hover:bg-[#EFE9DF]/45 -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-xl transition-colors duration-250">
                  <div className="md:col-span-4 flex items-center gap-4">
                    <span className="font-mono-tech text-xs text-[#FF4829] font-medium">
                      {cat.index}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-[#FBF9F5] border border-[#171412]/12 flex items-center justify-center text-[#171412] group-hover:bg-[#FF4829] group-hover:text-[#FBF9F5] group-hover:border-[#FF4829] transition-colors">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#171412]">
                      {cat.label}
                    </h3>
                  </div>

                  <div className="md:col-span-8 flex flex-wrap gap-2">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="font-mono-tech text-xs sm:text-[13px] px-3.5 py-2 rounded-full bg-[#FBF9F5] border border-[#171412]/12 text-[#171412] hover:border-[#FF4829] hover:text-[#FF4829] transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Soft Skills */}
        <Reveal delay={80} className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading text-2xl font-bold text-[#171412]">
              Soft Skills
            </h3>
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#5F5A56]">
              06 TRAITS
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {softSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="editorial-card rounded-2xl p-5 flex flex-col items-start gap-3"
                >
                  <span className="w-9 h-9 rounded-full bg-[#EFE9DF] text-[#FF4829] flex items-center justify-center">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="font-heading text-sm font-semibold text-[#171412]">
                    {skill.name}
                  </span>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Continuous Learning Statement */}
        <Reveal delay={120}>
          <div className="rounded-2xl bg-[#EFE9DF] border border-[#171412]/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <span className="w-12 h-12 rounded-full bg-[#FBF9F5] border border-[#171412]/12 text-[#FF4829] flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#FF4829] block mb-1">
                CONTINUOUS LEARNING
              </span>
              <p className="text-sm sm:text-base text-[#171412] leading-relaxed max-w-3xl">
                As a passionate learner, I'm constantly exploring new technologies and methodologies — currently going deeper into advanced AI concepts, modern full-stack frameworks, and scalable backend architecture.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Skills;
