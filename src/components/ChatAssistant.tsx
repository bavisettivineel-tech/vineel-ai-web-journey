import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, Send, X, User } from "lucide-react";

interface Message {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: Date;
}

const quickPrompts = [
  "About VRK Solutions",
  "Show flagship projects",
  "Technical skills",
  "How to hire Vineel?",
];

const ChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Hi! I'm Vineel's assistant. Ask me about VRK Solutions, his flagship projects, skills, experience, or how to get in touch.",
      role: "assistant",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 140);
    }
  }, [isOpen]);

  const getLocalResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();

    if (
      input.includes("vrk") ||
      input.includes("founder") ||
      input.includes("company")
    ) {
      return "Vineel Bavisetti is the Founder of VRK Solutions, his tech & digital solutions venture focused on delivering modern web platforms, AI-powered applications, and scalable full-stack solutions tailored for businesses and clients.";
    }

    if (
      /\b(hello|hi|hey|good morning|good afternoon|good evening|whats up|what's up|wassup)\b/.test(
        input
      )
    ) {
      return "Hello! I'm here to help you explore Vineel Bavisetti's portfolio — including VRK Solutions, his projects, skills, and experience. What would you like to know?";
    }

    if (input.includes("thank")) {
      return "You're welcome! Let me know if you'd like to learn anything else about Vineel's work or reach out for a project.";
    }

    if (input.includes("bye") || input.includes("see you")) {
      return "Goodbye! Thanks for exploring Vineel's portfolio.";
    }

    if (
      input.includes("project") ||
      input.includes("work") ||
      input.includes("portfolio") ||
      input.includes("agrigold") ||
      input.includes("ecommerce") ||
      input.includes("e-commerce") ||
      input.includes("car") ||
      input.includes("real estate")
    ) {
      return "Here are Vineel's featured projects:\n\n• AI AgriGold – Smart farming assistant with crop disease detection, weather updates, crop recommendations, and market prices.\n• VRK Solutions: AI-Powered Education Platform – Full-stack learning platform (primary through degree) with AI summarization shortening study material by 65%.\n• B2B E-Commerce Platform – Dual Admin & User portals supporting 10,000+ daily users across multiple servers.\n• ChatCode – Real-time chat app with Supabase Realtime, WebRTC voice/video calls, presence, and read receipts.\n• Personal Portfolio (vineelbavisetti.in) – Responsive React/TypeScript showcase with 100/100 Lighthouse performance.\n• Premium Car Travels & Real Estate Listings – Freelancing booking & property management platforms.";
    }

    if (
      input.includes("skill") ||
      input.includes("technology") ||
      input.includes("tech") ||
      input.includes("stack") ||
      input.includes("python") ||
      input.includes("react")
    ) {
      return "Vineel's technical stack:\n\n• Frontend: React, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Flutter, Vite\n• Backend: Node.js, Express.js, REST API Design, Authentication, Authorization\n• Database: PostgreSQL (Supabase), MongoDB, SQL, Database Schema Design\n• Languages: Python, JavaScript, TypeScript, Java, Dart, SQL\n• Tools & Cloud: Git, GitHub, Vercel, Netlify, AWS, Testing, CI/CD, Agile/Scrum, Deployment";
    }

    if (
      input.includes("experience") ||
      input.includes("internship") ||
      input.includes("x-factor") ||
      input.includes("codsoft") ||
      input.includes("codealpha")
    ) {
      return "Vineel's experience includes:\n\n• Founder & Full Stack Developer — VRK Solutions (Freelance, 2026 – Present)\n• Full Stack Developer — Anuverse Studios (Q3 – Q4 2025)\n• Editor, Thumbnail Designer & AI Tools Researcher — X-Factor Company (founded by Rajesh Adapa)\n• Python Developer Intern — CodAlpha (3 standalone apps, 40% faster execution)\n• Python Developer Intern — CodSoft (5 projects, 60% faster CLI inventory tool)";
    }

    if (
      input.includes("education") ||
      input.includes("college") ||
      input.includes("kiet")
    ) {
      return "Vineel is pursuing a Diploma in Computer Engineering (CME) at KIET Group of Institutions (1st Year). Completed 10th Grade with 65%.";
    }

    if (
      input.includes("freelance") ||
      input.includes("hire") ||
      input.includes("service")
    ) {
      return "Vineel is available for freelancing through VRK Solutions:\n\n• Web Development\n• Python Development\n• Full Stack Projects\n\nSend a message in the Contact section or on WhatsApp to discuss your project requirements!";
    }

    if (
      input.includes("price") ||
      input.includes("pricing") ||
      input.includes("cost") ||
      input.includes("rate")
    ) {
      return "Every project is scoped individually based on your requirements. Reach out through the Contact section or WhatsApp and Vineel will reply within 24 hours!";
    }

    if (
      input.includes("contact") ||
      input.includes("email") ||
      input.includes("whatsapp") ||
      input.includes("phone")
    ) {
      return "Email: vineelbavisettiwork@gmail.com\nPhone / WhatsApp: +91 93988 45947\nLinkedIn: linkedin.com/in/vineel-bavisetti\nGitHub: github.com/bavisettivineel-tech\nLocation: Andhra Pradesh, India";
    }

    return "I can tell you about VRK Solutions, Vineel's 4 flagship projects, tech stack, internships, education at KIET, or how to hire him. Try one of the quick buttons below!";
  };

  const sendMessage = (text?: string) => {
    const messageToSend = (text ?? inputMessage).trim();
    if (!messageToSend || isLoading) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        content: messageToSend,
        role: "user",
        timestamp: new Date(),
      },
    ]);
    setInputMessage("");
    setIsLoading(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          content: getLocalResponse(messageToSend),
          role: "assistant",
          timestamp: new Date(),
        },
      ]);
      setIsLoading(false);
    }, 450);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="chat-fab"
            type="button"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open portfolio assistant"
            aria-expanded={false}
            className="w-14 h-14 rounded-full bg-[#FF4829] hover:bg-[#E03A1E] text-[#FBF9F5] shadow-[0_14px_32px_-8px_rgba(255,72,41,0.5)] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#171412] focus-visible:ring-offset-2"
          >
            <MessageSquare className="w-5 h-5" aria-hidden="true" />
          </motion.button>
        ) : (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Vineel portfolio assistant"
            className="w-[calc(100vw-32px)] sm:w-[370px] h-[min(510px,calc(100svh-100px))] bg-[#FBF9F5] text-[#171412] rounded-2xl border border-[#171412]/15 shadow-[0_28px_64px_-20px_rgba(23,20,18,0.28)] flex flex-col overflow-hidden"
          >
            {/* Header (Light Editorial) */}
            <div className="flex items-center justify-between px-4 py-3.5 bg-[#EFE9DF] hairline-b">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-[#FF4829] text-[#FBF9F5] flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading font-bold text-sm text-[#171412] leading-tight">
                    Portfolio Assistant
                  </h3>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#5F5A56]">
                    Vineel · VRK Solutions
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close assistant"
                className="min-w-[40px] min-h-[40px] rounded-full bg-[#FBF9F5] border border-[#171412]/15 text-[#171412] hover:border-[#FF4829] hover:text-[#FF4829] flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4829]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F6F4F0]">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-2 ${
                    message.role === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.role === "user"
                        ? "bg-[#171412] text-[#FBF9F5]"
                        : "bg-[#FBF9F5] border border-[#171412]/15 text-[#FF4829]"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </span>
                  <div
                    className={`max-w-[80%] ${
                      message.role === "user" ? "text-right" : "text-left"
                    }`}
                  >
                    <div
                      className={`px-3.5 py-2.5 rounded-2xl text-sm whitespace-pre-line leading-relaxed ${
                        message.role === "user"
                          ? "bg-[#171412] text-[#FBF9F5] rounded-tr-sm"
                          : "bg-[#FBF9F5] text-[#171412] border border-[#171412]/10 rounded-tl-sm"
                      }`}
                    >
                      {message.content}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-start gap-2">
                  <span className="w-7 h-7 rounded-full bg-[#FBF9F5] border border-[#171412]/15 text-[#FF4829] flex items-center justify-center">
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <div className="bg-[#FBF9F5] border border-[#171412]/10 px-4 py-3 rounded-2xl rounded-tl-sm flex gap-1.5">
                    <span className="w-1.5 h-1.5 bg-[#FF4829] rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-[#FF4829] rounded-full animate-bounce [animation-delay:120ms]" />
                    <span className="w-1.5 h-1.5 bg-[#FF4829] rounded-full animate-bounce [animation-delay:240ms]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-3 py-2 bg-[#FBF9F5] hairline-t flex gap-1.5 overflow-x-auto no-scrollbar">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  disabled={isLoading}
                  className="font-mono-tech text-[10px] whitespace-nowrap px-3 py-1.5 rounded-full bg-[#EFE9DF] text-[#171412] hover:bg-[#FF4829] hover:text-[#FBF9F5] transition-colors flex-shrink-0"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 bg-[#FBF9F5] hairline-t flex gap-2">
              <Input
                ref={inputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about Vineel..."
                disabled={isLoading}
                aria-label="Message input"
                className="flex-1 h-11 rounded-full bg-[#F6F4F0] border-[#171412]/15 text-[#171412] focus-visible:ring-[#FF4829]"
              />
              <Button
                onClick={() => sendMessage()}
                disabled={isLoading || !inputMessage.trim()}
                aria-label="Send message"
                variant="hero"
                size="icon"
                className="flex-shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatAssistant;
