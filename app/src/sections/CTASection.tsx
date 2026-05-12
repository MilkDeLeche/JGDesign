import { motion } from 'framer-motion';
import { ScrollReveal } from '../components/ScrollReveal';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function CTASection() {
  return (
    <section id="contact" className="bg-zinc-50 px-6 pb-20 pt-8 md:px-10 md:pb-28">
      <div className="flex flex-col items-center">
        <ScrollReveal className="mb-10 w-full md:mb-12">
          <div className="overflow-hidden">
            <motion.h2
              initial={{ opacity: 0, y: 56 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: EXPO_OUT }}
              className="display-heading"
            >
              Focused on quality
            </motion.h2>
          </div>

          <div className="overflow-hidden">
            <motion.h2
              initial={{ opacity: 0, y: 56 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.12, ease: EXPO_OUT }}
              className="display-heading text-right"
            >
              Driven by creativity
            </motion.h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.25}>
          <a href="/#contact" className="template-button group">
            <span className="flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
              Tell us about your project
              <span className="template-button-dot" />
            </span>
            <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
              Tell us about your project
              <span className="template-button-dot" />
            </span>
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
