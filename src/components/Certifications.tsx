import { Button } from "@/components/ui/button";
import {
  ArrowUpRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "@/components/Reveal";

const verifiedSkills = [
  "Python Programming",
  "Problem Solving",
  "Software Development",
  "Project Management",
];

const Certifications = () => {
  const { toast } = useToast();

  const downloadCertificate = (fileName: string, displayName: string) => {
    const link = document.createElement("a");
    link.href = `/certificates/${fileName}`;
    link.download = displayName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast({
      title: "Certificate Downloaded",
      description: `${displayName} has been downloaded successfully.`,
    });
  };

  return (
    <section
      id="certifications"
      className="relative py-20 md:py-28 bg-[#EFE9DF]/45 text-[#171412] hairline-b"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <Reveal className="grid lg:grid-cols-12 gap-6 items-end pb-10 mb-12 hairline-b">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF4829] block mb-3">
              04 / CREDENTIALS
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#171412] leading-[1.05]">
              My <span className="text-[#FF4829]">Certifications</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#5F5A56] leading-relaxed">
              Professional certifications and achievements that showcase my expertise and continuous learning journey.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-10">
          {/* Primary Certificate */}
          <Reveal variant="left" className="md:col-span-7">
            <div className="editorial-card rounded-2xl p-6 sm:p-8 h-full flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-6">
                <span className="w-12 h-12 rounded-full bg-[#EFE9DF] text-[#FF4829] flex items-center justify-center">
                  <Award className="w-6 h-6" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#15803D]/10 text-[#15803D] border border-[#15803D]/25 font-mono-tech text-[11px] font-medium uppercase tracking-[0.08em]">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Completed
                </span>
              </div>

              <h3 className="font-heading text-2xl font-bold text-[#171412] mb-4">
                Python Programming Internship
              </h3>

              <div className="grid sm:grid-cols-2 gap-3 p-4 rounded-xl bg-[#F6F4F0] border border-[#171412]/10 mb-5 text-sm">
                <div className="flex items-center gap-2 text-[#171412] font-medium">
                  <Building2
                    className="w-4 h-4 text-[#FF4829] flex-shrink-0"
                    aria-hidden="true"
                  />
                  CodSoft
                </div>
                <div className="flex items-center gap-2 text-[#5F5A56]">
                  <Calendar
                    className="w-4 h-4 text-[#FF4829] flex-shrink-0"
                    aria-hidden="true"
                  />
                  Aug 20 – Sep 20, 2025
                </div>
                <div className="font-mono-tech text-xs text-[#5F5A56]">
                  <span className="text-[#171412] font-semibold">ID:</span> 26efef0
                </div>
                <div className="font-mono-tech text-xs text-[#5F5A56]">
                  <span className="text-[#171412] font-semibold">Duration:</span>{" "}
                  4 weeks virtual
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#5F5A56] leading-relaxed mb-6 flex-1">
                Successfully completed a comprehensive 4-week virtual internship program in Python Programming, demonstrating exceptional skills and making valuable contributions to assigned tasks and projects.
              </p>

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="hero"
                  className="flex-1 sm:flex-none"
                  onClick={() =>
                    downloadCertificate(
                      "codealpha-internship-certificate.pdf",
                      "CodSoft_Python_Programming_Certificate.pdf"
                    )
                  }
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download Certificate
                </Button>
                <Button
                  variant="outline"
                  onClick={() => window.open("https://www.codsoft.in", "_blank", "noopener,noreferrer")}
                  aria-label="Visit CodSoft website"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  Issuer
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Verified Skills & In Progress */}
          <Reveal
            variant="right"
            delay={80}
            className="md:col-span-5 flex flex-col gap-6"
          >
            <div className="editorial-card rounded-2xl p-6 sm:p-8 flex-1">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-full bg-[#EFE9DF] text-[#171412] flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-[#FF4829]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold text-[#171412]">
                    Skills Verified
                  </h3>
                  <p className="font-mono-tech text-[11px] text-[#5F5A56]">
                    Through internships &amp; projects
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {verifiedSkills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-2 font-mono-tech text-xs px-3 py-1.5 rounded-full bg-[#F6F4F0] border border-[#171412]/12 text-[#171412]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4829]" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-dashed border-[#171412]/25 bg-[#FBF9F5]/80 p-6 flex items-center gap-4">
              <span className="w-10 h-10 rounded-full bg-[#EFE9DF] text-[#5F5A56] flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h4 className="font-heading text-sm font-bold text-[#171412]">
                  More Certifications Coming Soon
                </h4>
                <p className="text-xs sm:text-sm text-[#5F5A56] mt-0.5">
                  Currently working on additional certifications and professional development courses.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Light Editorial Callout Banner */}
        <Reveal delay={120}>
          <div className="rounded-2xl bg-[#FBF9F5] border border-[#171412]/12 p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#171412] mb-2">
                Continuous Learning Journey
              </h3>
              <p className="text-sm sm:text-base text-[#5F5A56]">
                I'm committed to continuous learning and professional development. Stay tuned for more certifications and achievements as I expand my skill set.
              </p>
            </div>
            <Button
              variant="default"
              size="lg"
              className="w-full md:w-auto flex-shrink-0"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Get In Touch
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Certifications;
