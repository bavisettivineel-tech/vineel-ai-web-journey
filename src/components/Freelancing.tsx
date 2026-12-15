import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Code,
  Database,
  Globe,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";

const services = [
  {
    index: "01",
    icon: Globe,
    title: "Web Development",
    description:
      "Custom websites and web applications built with modern technologies.",
    features: [
      "Responsive Design",
      "React & Tailwind CSS",
      "Fast Performance",
      "SEO Optimized",
    ],
  },
  {
    index: "02",
    icon: Code,
    title: "Python Development",
    description:
      "Python applications, automation scripts, and backend solutions.",
    features: [
      "Custom Scripts",
      "Data Management",
      "API Integration",
      "Automation Tools",
    ],
  },
  {
    index: "03",
    icon: Database,
    title: "Full Stack Projects",
    description:
      "End-to-end application development with frontend and backend.",
    features: [
      "Database Design",
      "User Authentication",
      "API Development",
      "Deployment Support",
    ],
  },
];

const valueProps = [
  { icon: Clock, label: "Quick Turnaround" },
  { icon: Code, label: "Clean, Maintainable Code" },
  { icon: MessageSquare, label: "Regular Project Updates" },
  { icon: ShieldCheck, label: "Post-Delivery Support" },
];

const Freelancing = () => {
  const scrollToContact = (serviceTitle: string) => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    const subjectInput = document.getElementById(
      "subject"
    ) as HTMLInputElement | null;
    if (subjectInput) {
      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value"
      )?.set;
      nativeSetter?.call(subjectInput, `Inquiry: ${serviceTitle}`);
      subjectInput.dispatchEvent(new Event("input", { bubbles: true }));
    }
  };

  return (
    <section
      id="freelancing"
      className="relative py-20 md:py-28 bg-[#F6F4F0] text-[#171412] hairline-b"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <Reveal className="grid lg:grid-cols-12 gap-6 items-end pb-10 mb-12 hairline-b">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF4829] block mb-3">
              05 / AVAILABLE FOR HIRE
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#171412] leading-[1.05]">
              Freelancing <span className="text-[#FF4829]">Services</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#5F5A56] leading-relaxed">
              Let's bring your ideas to life! Through{" "}
              <strong className="text-[#171412] font-semibold">
                VRK Solutions
              </strong>
              , I offer professional web and Python development services tailored to your needs.
            </p>
          </div>
        </Reveal>

        {/* Services Grid (Zero Pricing) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-10">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={idx * 75} variant="scale">
                <div className="editorial-card rounded-2xl p-6 sm:p-8 h-full flex flex-col group">
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display-poster text-2xl text-[#FF4829]">
                      {service.index}
                    </span>
                    <span className="w-11 h-11 rounded-full bg-[#EFE9DF] text-[#171412] flex items-center justify-center group-hover:bg-[#FF4829] group-hover:text-[#FBF9F5] transition-colors">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#171412] mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5F5A56] mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 mb-8 flex-1">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2.5 text-sm text-[#171412]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#FF4829] flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={idx === 0 ? "hero" : "outline-primary"}
                    className="w-full"
                    onClick={() => scrollToContact(service.title)}
                  >
                    Discuss a Project
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Value Props */}
        <Reveal delay={100}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-[#EFE9DF] border border-[#171412]/10">
            {valueProps.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-[#FBF9F5] border border-[#171412]/8"
              >
                <span className="w-9 h-9 rounded-full bg-[#EFE9DF] text-[#FF4829] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#171412] leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Freelancing;
