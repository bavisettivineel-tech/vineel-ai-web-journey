import { useCallback, useState } from "react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Skills from "@/components/Skills";
import Certifications from "@/components/Certifications";
import Freelancing from "@/components/Freelancing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ChatAssistant from "@/components/ChatAssistant";
import VBSplash from "@/components/VBSplash";

const Index = () => {
  const [splashDone, setSplashDone] = useState(false);

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#F6F4F0] text-[#171412]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {!splashDone && <VBSplash onComplete={handleSplashComplete} />}

      <Navigation />

      <main id="main-content">
        <Hero />
        <About />
        <Portfolio />
        <Skills />
        <Certifications />
        <Freelancing />
        <Contact />
      </main>

      <Footer />
      <ChatAssistant />
    </div>
  );
};

export default Index;
