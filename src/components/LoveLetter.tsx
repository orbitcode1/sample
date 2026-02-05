import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '@/config/siteConfig';

interface LoveLetterProps {
  onComplete?: () => void;
}

const LoveLetter = ({ onComplete }: LoveLetterProps) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const fullText = siteConfig.loveLetter;

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
        setIsComplete(true);
        onComplete?.();
      }
    }, 30);

    return () => clearInterval(interval);
  }, [fullText, onComplete]);

  return (
    <motion.section
      className="min-h-screen flex items-center justify-center px-4 py-20 romantic-gradient relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Floating hearts in background */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-primary pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 20 + 10}px`,
            opacity: 0.2,
          }}
          animate={{
            y: [-20, 20],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          ❤️
        </motion.div>
      ))}

      <div className="max-w-2xl mx-auto">
        <motion.div
          className="glass-card p-8 md:p-12 rounded-2xl relative overflow-hidden"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {/* Decorative corner elements */}
          <div className="absolute top-4 left-4 text-2xl opacity-50">❤️</div>
          <div className="absolute top-4 right-4 text-2xl opacity-50">❤️</div>
          <div className="absolute bottom-4 left-4 text-2xl opacity-50">❤️</div>
          <div className="absolute bottom-4 right-4 text-2xl opacity-50">❤️</div>

          <motion.h2
            className="text-2xl md:text-3xl font-display gradient-text text-center mb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            My Dearest {siteConfig.girlfriendName} 💕
          </motion.h2>

          <div className="text-foreground/90 text-lg leading-relaxed font-serif whitespace-pre-line">
            {displayedText}
            {!isComplete && (
              <span className="typewriter-cursor inline-block w-0.5 h-5 bg-primary ml-1" />
            )}
          </div>

          {isComplete && (
            <motion.div
              className="mt-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-xl font-display gradient-text">
                Happy Valentine's Day, {siteConfig.girlfriendName} 💖
              </p>
              <p className="text-muted-foreground mt-4 text-lg">
                Forever yours,<br />
                <span className="text-foreground font-display">{siteConfig.yourName}</span>
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default LoveLetter;
