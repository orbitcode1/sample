import { motion } from 'framer-motion';
import { siteConfig } from '@/config/siteConfig';

const ContactSection = () => {
  return (
    <section className="py-16 px-4 romantic-gradient border-t border-border">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 rounded-2xl"
        >
          <h3 className="text-xl md:text-2xl font-display gradient-text mb-4">
            Want a custom website like this? 💫
          </h3>
          <p className="text-muted-foreground mb-6">
            Create your own personalized Valentine proposal website.
            Make someone's day unforgettable!
          </p>
          {siteConfig.contactHandle && (
            <motion.a
              href={`https://twitter.com/${siteConfig.contactHandle.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full
                         bg-primary text-primary-foreground font-display
                         btn-glow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact {siteConfig.contactHandle}
            </motion.a>
          )}
        </motion.div>

        <motion.p
          className="text-muted-foreground/50 text-sm mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          Made with 💖 for someone special
        </motion.p>
      </div>
    </section>
  );
};

export default ContactSection;
