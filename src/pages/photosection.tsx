import { motion } from "framer-motion";
import GalleryCards from "@/components/GalleryCards";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import MusicPlayer from "@/components/MusicPlayer";
import FloatingHearts from "@/components/FloatingHearts";
import { siteConfig, ThemeType } from "@/config/siteConfig";
import { useEffect, useState } from "react";

const PhotoSection = () => {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(siteConfig.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", currentTheme);
  }, [currentTheme]);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-white">
      {/* 🌌 Cinematic Romantic Background */}
      <div className="fixed inset-0 -z-10 romantic-gradient" />

      {/* 💖 Ambient glow */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[28rem] h-[28rem] bg-glow-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-glow-accent/10 rounded-full blur-3xl" />
      </div>

      {/* 💕 Floating hearts */}
      <FloatingHearts count={14} />

      {/* 🔀 Theme + Music */}
      <ThemeSwitcher currentTheme={currentTheme} onThemeChange={setCurrentTheme} />
      <MusicPlayer musicUrl={siteConfig.musicUrl} />

      {/* 📸 Gallery */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <GalleryCards />
      </motion.div>
    </div>
  );
};

export default PhotoSection;