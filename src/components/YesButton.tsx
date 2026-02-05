import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

interface YesButtonProps {
  onYes: () => void;
}

const YesButton = ({ onYes }: YesButtonProps) => {
  const [isHovering, setIsHovering] = useState(false);

  const handleClick = () => {
    // Trigger confetti explosion
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const colors = ['#ff6b6b', '#ee5a5a', '#ff8787', '#ffc0cb', '#ffb6c1', '#ff69b4'];

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        particleCount,
        startVelocity: 30,
        spread: 360,
        origin: {
          x: randomInRange(0.1, 0.9),
          y: Math.random() - 0.2,
        },
        colors,
        shapes: ['circle', 'square'],
        gravity: 0.8,
        scalar: 1.2,
      });
    }, 250);

    // Heart-shaped confetti burst from center
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { x: 0.5, y: 0.5 },
      colors: ['#ff6b6b', '#ff8787', '#ffc0cb'],
      shapes: ['circle'],
      scalar: 1.5,
    });

    onYes();
  };

  return (
    <motion.button
      onClick={handleClick}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={`relative px-10 py-4 rounded-full font-display text-lg
                  bg-primary text-primary-foreground
                  border-2 border-primary
                  btn-glow overflow-hidden
                  ${isHovering ? 'heartbeat' : ''}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Shimmer effect */}
      <motion.div
        className="absolute inset-0 shimmer"
        initial={{ x: '-100%' }}
        animate={{ x: isHovering ? '100%' : '-100%' }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      />
      
      {/* Sparkle effects on hover */}
      {isHovering && (
        <>
          {[...Array(5)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute text-xs"
              style={{
                left: `${20 + i * 15}%`,
                top: `${30 + (i % 2) * 40}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
            >
              ✨
            </motion.span>
          ))}
        </>
      )}
      
      <span className="relative z-10 flex items-center gap-2">
        💖 Yes, of course!
      </span>
    </motion.button>
  );
};

export default YesButton;
