import { motion } from 'framer-motion';
import { siteConfig } from '@/config/siteConfig';

const PhotoGallery = () => {
  const { photos } = siteConfig;

  if (!photos || photos.length === 0) return null;

  const rotations = [-3, 2, -2];

  return (
    <section className="py-20 px-4 romantic-gradient">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          className="text-3xl md:text-4xl font-display gradient-text text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Our Beautiful Memories 📸
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              className="polaroid"
              style={{ '--rotation': `${rotations[index % 3]}deg` } as React.CSSProperties}
              initial={{ opacity: 0, y: 50, rotate: rotations[index % 3] - 10 }}
              whileInView={{ opacity: 1, y: 0, rotate: rotations[index % 3] }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.05, 
                rotate: 0,
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 30px hsl(var(--glow-primary) / 0.3)'
              }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={photo.url}
                  alt={photo.caption}
                  className="w-48 h-48 md:w-56 md:h-56 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
              </div>
              <p className="absolute bottom-2 left-0 right-0 text-center text-sm text-foreground/80 font-serif">
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhotoGallery;
