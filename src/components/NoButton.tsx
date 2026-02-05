import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { noButtonReasons } from '@/config/siteConfig';

const NoButton = () => {
  const [clickCount, setClickCount] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [currentReason, setCurrentReason] = useState('');
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleNoClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    // Show a random reason
    const randomReason = noButtonReasons[newCount % noButtonReasons.length];
    setCurrentReason(randomReason);

    // Move button to random position
    const maxX = window.innerWidth - 200;
    const maxY = window.innerHeight - 100;
    const newX = Math.random() * maxX - maxX / 2;
    const newY = Math.random() * maxY - maxY / 2;
    
    setPosition({ x: newX, y: newY });
  };

  const handleMouseEnter = () => {
    // Sometimes dodge on hover after first click
    if (clickCount > 0 && Math.random() > 0.5) {
      handleNoClick();
    }
  };

  return (
    <div className="relative">
      <motion.button
        ref={buttonRef}
        onClick={handleNoClick}
        onMouseEnter={handleMouseEnter}
        className="relative px-8 py-4 rounded-full font-display text-lg 
                   bg-secondary text-secondary-foreground
                   border border-border hover:border-muted-foreground
                   transition-colors duration-300 btn-glow-accent"
        animate={{
          x: position.x,
          y: position.y,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 20,
        }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        😅 No
      </motion.button>

      {currentReason && (
        <motion.div
          key={currentReason}
          className="absolute top-full mt-4 left-1/2 -translate-x-1/2 whitespace-nowrap
                     glass-card px-4 py-2 rounded-lg text-sm text-foreground"
          initial={{ opacity: 0, y: -10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          style={{
            transform: `translateX(${position.x}px)`,
          }}
        >
          {currentReason}
        </motion.div>
      )}
    </div>
  );
};

export default NoButton;
