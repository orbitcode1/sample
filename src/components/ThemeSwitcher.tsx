import { motion } from "framer-motion";
import { useCallback } from "react";
import { ThemeType } from "@/config/siteConfig";

interface ThemeSwitcherProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

const THEMES: { id: ThemeType; label: string; icon: string }[] = [
  { id: "dark-romantic", label: "Dark Romantic", icon: "🌑" },
  { id: "pastel-love", label: "Pastel Love", icon: "🌸" },
  { id: "cinematic-gold", label: "Cinematic Gold", icon: "🎬" },
];

const ThemeSwitcher = ({ currentTheme, onThemeChange }: ThemeSwitcherProps) => {
  const handleChange = useCallback(
    (theme: ThemeType) => {
      if (theme !== currentTheme) onThemeChange(theme);
    },
    [currentTheme, onThemeChange]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: -16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.6, stiffness: 220, damping: 18 }}  // ✅ TS-safe spring
      className="fixed top-4 right-4 z-50 glass-card rounded-full p-1.5 flex gap-1 backdrop-blur-xl shadow-lg"
      role="tablist"
      aria-label="Theme switcher"
    >
      {THEMES.map((theme) => {
        const isActive = currentTheme === theme.id;

        return (
          <motion.button
            key={theme.id}
            onClick={() => handleChange(theme.id)}
            className={`relative px-3.5 py-2 rounded-full text-sm
              focus:outline-none focus-visible:ring-2 focus-visible:ring-primary
              transition-colors
              ${
                isActive
                  ? "text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            title={theme.label}
            role="tab"
            aria-selected={isActive}
          >
            {/* Active pill */}
            {isActive && (
              <motion.div
                layoutId="theme-indicator"
                className="absolute inset-0 rounded-full bg-primary shadow-md"
                transition={{ stiffness: 320, damping: 24 }} // ✅ no "type" to avoid TS error
              />
            )}

            {/* Hover glow */}
            {!isActive && (
              <motion.div
                className="absolute inset-0 rounded-full bg-primary/10 opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
            )}

            <span className="relative z-10 text-base">
              {theme.icon}
            </span>
          </motion.button>
        );
      })}
    </motion.div>
  );
};

export default ThemeSwitcher;