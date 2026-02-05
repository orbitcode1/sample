import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig, ThemeType } from "@/config/siteConfig";
import HeroSection from "@/components/HeroSection";
import LoveLetter from "@/components/LoveLetter";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import MusicPlayer from "@/components/MusicPlayer";
import FloatingHearts from "@/components/FloatingHearts";

const Index = () => {
  const [showLoveLetter, setShowLoveLetter] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(siteConfig.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", currentTheme);
  }, [currentTheme]);

  const handleYes = () => {
    setShowLoveLetter(true);
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 100);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden text-white">
      {/* 🌌 Global Background */}
      <div className="fixed inset-0 -z-10 romantic-gradient" />

      {/* 💖 Ambient glow */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] bg-glow-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-glow-accent/10 rounded-full blur-3xl" />
      </div>

      {/* 💕 Floating hearts */}
      <FloatingHearts count={20} />

      {/* 🔀 Theme + Music */}
      <ThemeSwitcher currentTheme={currentTheme} onThemeChange={setCurrentTheme} />
      <MusicPlayer musicUrl={siteConfig.musicUrl} />

      <AnimatePresence mode="wait">
        {!showLoveLetter && (
          <motion.div
            key="hero"
            className="bg-transparent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HeroSection onYes={handleYes} />
          </motion.div>
        )}

        {showLoveLetter && (
          <motion.div
            key="love-letter"
            className="bg-transparent flex flex-col items-center"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <LoveLetter />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;