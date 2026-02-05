import { motion } from 'framer-motion';
import { ThemeType } from '@/config/siteConfig';

interface ThemeSwitcherProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

const themes: { id: ThemeType; label: string; icon: string }[] = [
  { id: 'dark-romantic', label: 'Dark Romantic', icon: '🌑' },
  { id: 'pastel-love', label: 'Pastel Love', icon: '🌸' },
  { id: 'cinematic-gold', label: 'Cinematic Gold', icon: '🎬' },
];

const ThemeSwitcher = ({ currentTheme, onThemeChange }: ThemeSwitcherProps) => {
  return (
    <motion.div
      className="fixed top-4 right-4 z-50 glass-card rounded-full p-1 flex gap-1"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1 }}
    >
      {themes.map((theme) => (
        <motion.button
          key={theme.id}
          onClick={() => onThemeChange(theme.id)}
          className={`relative px-3 py-2 rounded-full text-sm transition-all duration-300 ${
            currentTheme === theme.id
              ? 'text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title={theme.label}
        >
          {currentTheme === theme.id && (
            <motion.div
              layoutId="theme-indicator"
              className="absolute inset-0 bg-primary rounded-full"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{theme.icon}</span>
        </motion.button>
      ))}
    </motion.div>
  );
};

export default ThemeSwitcher;
