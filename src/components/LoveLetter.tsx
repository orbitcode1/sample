import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";
import { useNavigate } from "react-router-dom";

interface LoveLetterProps {
  onComplete?: () => void;
}

const LoveLetter = ({ onComplete }: LoveLetterProps) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const fullText = siteConfig.loveLetter;
  const navigate = useNavigate();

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
      className="min-h-screen flex items-center justify-center px-4 py-20 relative bg-transparent"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Floating hearts */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none text-primary/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${Math.random() * 20 + 10}px`,
          }}
          animate={{ y: [-20, 20], rotate: [0, 10, -10, 0] }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          ❤️
        </motion.div>
      ))}

      <div className="max-w-2xl mx-auto w-full">
        <motion.div
          className="bg-black/30 backdrop-blur-xl p-8 md:p-12 rounded-2xl relative overflow-hidden border border-white/10 shadow-2xl"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          {/* Corners */}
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

          <div className="text-white/90 text-lg leading-relaxed font-serif whitespace-pre-line">
            {displayedText}
            {!isComplete && (
              <span className="inline-block w-0.5 h-5 bg-primary ml-1 animate-pulse" />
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
              <p className="text-white/70 mt-4 text-lg">
                Forever yours,
                <br />
                <span className="text-white font-display">
                  {siteConfig.yourName}
                </span>
              </p>

              {/* 💞 Memories Button */}
              <AnimatePresence>
                <motion.button
                  key="memories-btn"
                  onClick={() => navigate("/photosection")}
                  className="mt-10 rounded-full px-10 py-4 text-lg font-semibold tracking-wide
                             bg-gradient-to-r from-rose-500 via-pink-500 to-red-500
                             shadow-2xl shadow-rose-500/30 hover:shadow-rose-500/60"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: [1, 1.1, 1], y: [0, -6, 0] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  Memories 💞
                </motion.button>
              </AnimatePresence>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default LoveLetter;