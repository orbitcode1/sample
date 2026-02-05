import { motion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";

const rotations = [-4, 3, -2, 2, -3];

const GalleryCards = () => {
  const { photos } = siteConfig;

  if (!photos?.length) return null;

  return (
    <section className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center text-4xl md:text-5xl font-display gradient-text mb-20"
        >
          Our Beautiful Memories ✨
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 place-items-center">
          {photos.map((photo, i) => {
            const rot = rotations[i % rotations.length];

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.06, rotate: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="relative w-[260px] h-[340px] rounded-3xl overflow-hidden bg-black/30 backdrop-blur-xl shadow-2xl border border-white/10"
                style={{ rotate: rot }}
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity" />

                {/* Caption */}
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white text-sm font-serif backdrop-blur-md bg-black/40">
                  {photo.caption}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GalleryCards;