import { motion } from "framer-motion";
import CommandBar from "./CommandBar";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <motion.div
        className="text-center mb-10 max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs text-primary mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" />
          Securing your automation workflows
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4">
          <span className="text-foreground">Protect your </span>
          <span className="text-gradient">n8n nodes</span>
        </h1>

        <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
          The security layer for workflow automation. Audit credentials,
          encrypt secrets, and guard your integrations in real-time.
        </p>
      </motion.div>

      <CommandBar />
    </section>
  );
};

export default HeroSection;
