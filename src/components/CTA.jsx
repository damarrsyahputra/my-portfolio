import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative bg-black px-6 md:px-16 py-24 overflow-hidden"
    >
      {/* Bentuk kuning melengkung di background */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-yellow-400 rounded-t-[100%]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center max-w-5xl mx-auto"
      >
        <h2 className="text-5xl md:text-7xl font-black text-white mb-4">
          Let's Make It Happen
        </h2>

        <p className="text-sm md:text-base font-medium text-black/80 mb-5 max-w-lg mx-auto">
          Always open to new opportunities, collaborations, and creative challenges.
          Let's work together to bring your insight to life.
        </p>

        <a
          href="mailto:damarrsyahptra16@gmail.com"
          className="inline-flex items-center gap-2 bg-black text-white text-sm font-medium px-6 py-3 rounded-full hover:text-yellow-400 transition-colors"
        >
          <ArrowRight size={16} />
          Get In Touch
        </a>
      </motion.div>
    </section>
  );
}