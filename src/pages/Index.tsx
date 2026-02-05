import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig, ThemeType } from '@/config/siteConfig';
import HeroSection from '@/components/HeroSection';
import LoveLetter from '@/components/LoveLetter';
import PhotoGallery from '@/components/PhotoGallery';
import ContactSection from '@/components/ContactSection';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import MusicPlayer from '@/components/MusicPlayer';
import FloatingHearts from '@/components/FloatingHearts';

const Index = () => {
  const [showLoveLetter, setShowLoveLetter] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(siteConfig.theme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
  }, [currentTheme]);

  const handleYes = () => {
    setShowLoveLetter(true);
    // Smooth scroll after animation starts
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen romantic-gradient overflow-x-hidden">
      <ThemeSwitcher currentTheme={currentTheme} onThemeChange={setCurrentTheme} />
      <MusicPlayer musicUrl={siteConfig.musicUrl} />

      <AnimatePresence mode="wait">
        {!showLoveLetter ? (
          <motion.div
            key="hero"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <HeroSection onYes={handleYes} />
            <PhotoGallery />
            <ContactSection />
          </motion.div>
        ) : (
          <motion.div
            key="love-letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <FloatingHearts count={30} />
            <LoveLetter />
            <PhotoGallery />
            <ContactSection />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
