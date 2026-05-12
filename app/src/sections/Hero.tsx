import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const taglineWords = ['The', 'JG', 'Designs', 'style', 'is', 'defined', 'by', 'strong,', 'solid', 'forms', 'with', 'subtle', 'elegance,', 'natural', 'balance', 'and', 'enduring', 'appeal'];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const opacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100dvh] w-full overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 h-[125%] w-full">
        <img src="/img/HERO/FORHERO.jpeg" alt="JG Designs featured home render" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-neutral-950/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/15 via-transparent to-neutral-950/55" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 min-h-[100dvh] px-6 pb-10 pt-28 md:px-10 md:pb-14">
        {/* Featured project bar — temporarily hidden
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: EXPO_OUT }}
          className="absolute inset-x-6 top-1/2 z-10 flex -translate-y-1/2 items-center justify-between gap-4 text-sm uppercase text-zinc-50 md:inset-x-10"
        >
          <span>Featured Project</span>
          <span className="hidden sm:block">Myrtle Pool House</span>
          <span>2024</span>
          <a href="#" className="group relative flex items-center gap-3 overflow-hidden rounded focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-50/50">
            <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
              View project
            </span>
            <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-start transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
              View project
            </span>
            <span className="template-button-dot" />
          </a>
        </motion.div>
        */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: EXPO_OUT }}
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6"
        >
          <img
            src="/img/LOGO/logoblk.png"
            alt="JG Designs"
            className="h-auto w-[clamp(11rem,32vw,20rem)] max-w-[min(88vw,24rem)] brightness-0 invert"
            loading="eager"
            fetchPriority="high"
          />
        </motion.div>

        <div className="absolute inset-x-5 bottom-7 z-20 flex items-end justify-between gap-6 md:inset-x-10 md:bottom-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04, delayChildren: 1.1 } } }}
            className="flex max-w-[19rem] flex-wrap gap-x-1.5 gap-y-0.5 overflow-hidden sm:max-w-sm md:max-w-[41rem] md:gap-x-2"
          >
            {taglineWords.map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EXPO_OUT } },
                }}
                className="font-display text-[clamp(1.18rem,6vw,1.62rem)] font-medium leading-[1.12] text-zinc-50 md:text-[clamp(1.65rem,2.4vw,2.38rem)]"
              >
                {word}
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.8 }}
            className="hidden shrink-0 text-sm uppercase text-zinc-50 md:block"
          >
            (Scroll down)
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
