import { Button } from "@/components/ui/button";
import {
  ArrowUp,
  Building2,
  Github,
  GraduationCap,
  Heart,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Mail,
      href: "mailto:vineelbavisettiwork@gmail.com",
      label: "Email",
    },
    { icon: Phone, href: "tel:+919398845947", label: "Phone" },
    { icon: MessageCircle, href: "https://wa.me/919398845947", label: "WhatsApp" },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/vineel-bavisetti",
      label: "LinkedIn",
    },
    {
      icon: Github,
      href: "https://github.com/bavisettivineel-tech",
      label: "GitHub",
    },
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Skills", href: "#skills" },
    { name: "Certifications", href: "#certifications" },
    { name: "Freelancing", href: "#freelancing" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-[#F6F4F0] text-[#171412]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 hairline-b">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-5 space-y-5">
            <div>
              <p className="font-display-poster text-4xl sm:text-5xl uppercase tracking-[-0.04em] text-[#171412] leading-none">
                VINEEL<span className="text-[#FF4829]">.</span>
              </p>
              <p className="text-sm sm:text-base text-[#5F5A56] leading-relaxed max-w-md mt-4">
                Founder of{" "}
                <strong className="text-[#171412] font-semibold">
                  VRK Solutions
                </strong>{" "}
                and a passionate Computer Engineering student exploring AI technologies and creating innovative web experiences. Ready to bring your ideas to life.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE9DF] border border-[#171412]/10 font-mono-tech text-[11px] text-[#171412]">
                <Building2 className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
                Founder of VRK Solutions
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FBF9F5] border border-[#171412]/10 font-mono-tech text-[11px] text-[#171412]">
                <GraduationCap className="w-3.5 h-3.5 text-[#FF4829]" aria-hidden="true" />
                CME Student at KIET
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  aria-label={label}
                  className="min-w-[44px] min-h-[44px] rounded-full bg-[#FBF9F5] border border-[#171412]/15 text-[#171412] hover:bg-[#FF4829] hover:text-[#FBF9F5] hover:border-[#FF4829] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#5F5A56]">
              NAVIGATION
            </h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="text-sm font-medium text-[#171412] hover:text-[#FF4829] transition-colors"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#5F5A56]">
              GET IN TOUCH
            </h4>
            <div className="space-y-3 text-sm">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#5F5A56] mb-0.5">
                  Email
                </p>
                <a
                  href="mailto:vineelbavisettiwork@gmail.com"
                  className="text-[#171412] hover:text-[#FF4829] transition-colors font-medium break-all"
                >
                  vineelbavisettiwork@gmail.com
                </a>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#5F5A56] mb-0.5">
                  Phone
                </p>
                <a
                  href="tel:+919398845947"
                  className="text-[#171412] hover:text-[#FF4829] transition-colors font-medium"
                >
                  +91 93988 45947
                </a>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#5F5A56] mb-0.5">
                  Location
                </p>
                <p className="text-[#171412] font-medium">
                  Andhra Pradesh, India
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="flex flex-wrap items-center justify-center sm:justify-start gap-1 font-mono-tech text-[11px] text-[#5F5A56] text-center sm:text-left">
            <span>© {currentYear} Vineel Bavisetti · VRK Solutions. Made with</span>
            <Heart
              className="w-3.5 h-3.5 text-[#FF4829] fill-[#FF4829]"
              aria-hidden="true"
            />
            <span>and passion for innovation.</span>
          </p>

          <Button
            variant="outline"
            size="sm"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="min-h-[40px] px-5 font-mono-tech text-[11px] uppercase tracking-[0.1em]"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Top
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
