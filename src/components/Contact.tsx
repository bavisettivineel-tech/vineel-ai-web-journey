import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "@/components/Reveal";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof FormData, string>>;

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const validate = (data: FormData): FieldErrors => {
    const next: FieldErrors = {};
    if (!data.name.trim()) next.name = "Please enter your full name.";
    if (!data.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!data.subject.trim()) next.subject = "Please enter a subject.";
    if (!data.message.trim()) next.message = "Please enter a message.";
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const whatsappMessage = `Hello! I'm ${formData.name}.\n\nSubject: ${formData.subject}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
      const encodedMessage = encodeURIComponent(whatsappMessage);
      window.open(
        `https://wa.me/919398845947?text=${encodedMessage}`,
        "_blank",
        "noopener,noreferrer"
      );

      toast({
        title: "Opening WhatsApp!",
        description:
          "Your message has been prepared. Please send it on WhatsApp.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast({
        title: "Failed to Open WhatsApp",
        description:
          "There was an error. Please try contacting directly via WhatsApp.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      toast({
        title: `${label} Copied`,
        description: `${value} copied to clipboard.`,
      });
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      toast({
        title: "Copy Failed",
        description: `Please copy manually: ${value}`,
        variant: "destructive",
      });
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "vineelbavisettiwork@gmail.com",
      href: "mailto:vineelbavisettiwork@gmail.com",
      copyable: true,
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 93988 45947",
      href: "tel:+919398845947",
      copyable: true,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+91 93988 45947",
      href: "https://wa.me/919398845947",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "Vineel Bavisetti",
      href: "https://linkedin.com/in/vineel-bavisetti",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "bavisettivineel-tech",
      href: "https://github.com/bavisettivineel-tech",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Andhra Pradesh, India",
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-20 md:py-28 bg-[#EFE9DF]/45 text-[#171412] hairline-b"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <Reveal className="grid lg:grid-cols-12 gap-6 items-end pb-10 mb-12 hairline-b">
          <div className="lg:col-span-7">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FF4829] block mb-3">
              06 / CONTACT
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#171412] leading-[1.05]">
              Get In <span className="text-[#FF4829]">Touch</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base sm:text-lg text-[#5F5A56] leading-relaxed">
              Ready to start your next project? Let's discuss how we can work together to bring your ideas to life.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-12">
          {/* Contact Form (Mobile-First) */}
          <Reveal variant="left" className="lg:col-span-7">
            <div className="rounded-2xl bg-[#FBF9F5] border border-[#171412]/12 p-6 sm:p-8 shadow-[0_14px_38px_-20px_rgba(23,20,18,0.12)]">
              <div className="mb-6">
                <h3 className="font-heading text-2xl font-bold text-[#171412]">
                  Send a Message
                </h3>
                <p className="text-sm text-[#5F5A56] mt-1">
                  Fill out the form below and I'll reach out to you on WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="name"
                      className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#171412] font-medium"
                    >
                      Full Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className="h-11 rounded-xl bg-[#F6F4F0] border-[#171412]/15 text-[#171412] placeholder:text-[#5F5A56]/70 focus-visible:ring-[#FF4829]"
                    />
                    {errors.name && (
                      <p
                        id="name-error"
                        role="alert"
                        className="flex items-center gap-1.5 text-xs text-destructive font-medium"
                      >
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#171412] font-medium"
                    >
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className="h-11 rounded-xl bg-[#F6F4F0] border-[#171412]/15 text-[#171412] placeholder:text-[#5F5A56]/70 focus-visible:ring-[#FF4829]"
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        role="alert"
                        className="flex items-center gap-1.5 text-xs text-destructive font-medium"
                      >
                        <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="subject"
                    className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#171412] font-medium"
                  >
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    aria-invalid={!!errors.subject}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    className="h-11 rounded-xl bg-[#F6F4F0] border-[#171412]/15 text-[#171412] placeholder:text-[#5F5A56]/70 focus-visible:ring-[#FF4829]"
                  />
                  {errors.subject && (
                    <p
                      id="subject-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-destructive font-medium"
                    >
                      <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#171412] font-medium"
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or how I can help..."
                    rows={5}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className="rounded-xl bg-[#F6F4F0] border-[#171412]/15 text-[#171412] placeholder:text-[#5F5A56]/70 focus-visible:ring-[#FF4829] resize-none"
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-xs text-destructive font-medium"
                    >
                      <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="hero"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  {isSubmitting ? "Opening WhatsApp..." : "Send via WhatsApp"}
                </Button>
              </form>
            </div>
          </Reveal>

          {/* Direct Details & Availability */}
          <Reveal
            variant="right"
            delay={80}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-2xl bg-[#FBF9F5] border border-[#171412]/12 p-6 sm:p-7">
              <h3 className="font-heading text-xl font-bold text-[#171412] mb-1">
                Contact Information
              </h3>
              <p className="text-sm text-[#5F5A56] mb-5">
                Prefer to reach out directly? Here are my contact details.
              </p>

              <div className="space-y-2.5">
                {contactInfo.map((contact) => {
                  const Icon = contact.icon;
                  const inner = (
                    <>
                      <span className="w-9 h-9 rounded-full bg-[#EFE9DF] text-[#FF4829] flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="flex-1 min-w-0">
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#5F5A56]">
                          {contact.label}
                        </p>
                        <p className="text-sm font-medium text-[#171412] truncate">
                          {contact.value}
                        </p>
                      </div>
                    </>
                  );

                  return (
                    <div
                      key={contact.label}
                      className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F6F4F0] border border-[#171412]/10 hover:border-[#FF4829]/45 transition-colors"
                    >
                      {contact.href ? (
                        <a
                          href={contact.href}
                          target={
                            contact.href.startsWith("http")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            contact.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="flex items-center gap-3 flex-1 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829] rounded-lg"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          {inner}
                        </div>
                      )}

                      {contact.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(contact.value, contact.label)}
                          aria-label={`Copy ${contact.label}`}
                          className="min-w-[40px] min-h-[40px] rounded-full bg-[#FBF9F5] border border-[#171412]/12 text-[#5F5A56] hover:text-[#FF4829] hover:border-[#FF4829] flex items-center justify-center transition-colors flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
                        >
                          {copiedKey === contact.label ? (
                            <Check className="w-4 h-4 text-[#15803D]" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-[#EFE9DF] border border-[#171412]/12 p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-full bg-[#FBF9F5] text-[#FF4829] flex items-center justify-center">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </span>
                <h3 className="font-heading text-lg font-bold text-[#171412]">
                  Availability
                </h3>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5F5A56]">Response Time</span>
                  <span className="font-mono-tech text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#15803D]/10 text-[#15803D]">
                    Within 24 hours
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5F5A56]">Freelance Status</span>
                  <span className="font-mono-tech text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#FF4829]/12 text-[#FF4829]">
                    Available
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#5F5A56]">Time Zone</span>
                  <span className="font-mono-tech text-xs text-[#171412]">
                    IST (UTC +5:30)
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Light Editorial Direct Action Strip */}
        <Reveal delay={120}>
          <div className="rounded-2xl bg-[#FBF9F5] border border-[#171412]/12 p-7 sm:p-10 text-center">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#171412] mb-3">
              Ready to Start Your Project?
            </h3>
            <p className="text-sm sm:text-base text-[#5F5A56] max-w-2xl mx-auto mb-6">
              Whether you need web development, AI integration, or creative content solutions, I'm here to help bring your vision to life. Let's create something amazing together!
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                variant="hero"
                size="lg"
                onClick={() =>
                  window.open(
                    "https://wa.me/919398845947?text=Hi!%20I%20want%20to%20start%20a%20project%20with%20you.",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Start on WhatsApp
              </Button>
              <Button
                variant="outline-primary"
                size="lg"
                onClick={() => (window.location.href = "tel:+919398845947")}
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Schedule a Call
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
