import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";

const rotations = [-4, 3, -2, 2, -3];

const PhotoGallery = () => {
  const { photos } = siteConfig;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!photos?.length) return null;

  const grid = useMemo(
    () => ({
      hidden: {},
      show: {
        transition: { staggerChildren: 0.12 },
      },
    }),
    []
  );

  const item = useMemo(
    () => ({
      hidden: { opacity: 0, y: 60, scale: 0.9 },
      show: { opacity: 1, y: 0, scale: 1 },
    }),
    []
  );

  return (
    <section className="relative py-28 px-4 romantic-gradient overflow-hidden">
      {/* Ambient glow particles */}
      <div className="pointer-events-none absolute inset-0 opacity-30 blur-3xl">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-primary/30" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-rose-500/20" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <motion.h2
          className="text-3xl md:text-5xl font-display gradient-text text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Our Beautiful Memories ✨
        </motion.h2>

        {/* Masonry grid */}
        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-120px" }}
          className="columns-2 md:columns-3 gap-6 space-y-6"
        >
          {photos.map((photo, i) => {
            const rot = rotations[i % rotations.length];

            return (
              <motion.div
                key={i}
                variants={item}
                className="relative break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group"
                style={{ rotate: rot }}
                whileHover={{ scale: 1.04, rotate: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                onClick={() => setActiveIndex(i)}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Glass overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Caption */}
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-black/40 backdrop-blur-md translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-sm md:text-base text-white/90 font-serif">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.9, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 40 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={photos[activeIndex].url}
                alt={photos[activeIndex].caption}
                className="w-full rounded-3xl shadow-2xl"
              />
              <p className="mt-4 text-center text-white/80 font-serif">
                {photos[activeIndex].caption}
              </p>

              {/* Close hint */}
              <p className="mt-2 text-center text-xs text-white/40">
                Click anywhere to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoGallery;