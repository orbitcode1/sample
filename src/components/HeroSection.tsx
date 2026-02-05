import { motion } from "framer-motion";
import { siteConfig } from "@/config/siteConfig";
import YesButton from "./YesButton";
import NoButton from "./NoButton";

interface HeroSectionProps {
  onYes: () => void;
}

const HeroSection = ({ onYes }: HeroSectionProps) => {
  return (
    <section className="relative z-20 min-h-screen flex items-center justify-center overflow-hidden bg-transparent">
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <motion.div
            className="text-4xl mb-6"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          >
            💝
          </motion.div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
            <span className="gradient-text">Will You Be My Valentine,</span>
            <br />
            <motion.span
              className="text-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {siteConfig.girlfriendName}?
            </motion.span>
            <motion.span
              className="inline-block ml-2"
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatDelay: 2.5 }}
            >
              ❤️
            </motion.span>
          </h1>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground mb-14 font-serif"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            I built this little world just for you.
          </motion.p>

          <motion.div
  className="mt-6 flex items-center justify-center pointer-events-auto"
  initial={{ opacity: 0, y: 18 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 1.2 }}
>
  <div className="flex flex-col gap-6 md:flex-row md:gap-16 items-center">
    {/* YES on top (mobile) / left (desktop) */}
    <div className="w-[220px] flex justify-center pointer-events-auto">
      <YesButton onYes={onYes} />
    </div>

    {/* NO below (mobile) / right (desktop) */}
    <div className="w-[220px] flex justify-center pointer-events-auto">
      <NoButton />
    </div>
  </div>
</motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;