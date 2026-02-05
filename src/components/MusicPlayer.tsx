import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface MusicPlayerProps {
  musicUrl?: string;
}

const MusicPlayer = ({ musicUrl }: MusicPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showIndicator, setShowIndicator] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (musicUrl) {
      audioRef.current = new Audio(musicUrl);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [musicUrl]);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setShowIndicator(false);
    } else {
      audioRef.current.play();
      setShowIndicator(true);
      setTimeout(() => setShowIndicator(false), 3000);
    }
    setIsPlaying(!isPlaying);
  };

  if (!musicUrl) return null;

  return (
    <>
      <motion.button
        onClick={toggleMusic}
        className="fixed bottom-4 right-4 z-50 glass-card p-3 rounded-full btn-glow"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5 text-primary" />
        ) : (
          <VolumeX className="w-5 h-5 text-muted-foreground" />
        )}
      </motion.button>

      <AnimatePresence>
        {showIndicator && (
          <motion.div
            className="fixed bottom-16 right-4 z-50 glass-card px-4 py-2 rounded-full text-sm text-foreground music-pulse"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            🎵 Playing for you
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MusicPlayer;
