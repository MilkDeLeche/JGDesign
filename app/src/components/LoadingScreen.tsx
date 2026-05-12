import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  isLoading: boolean;
}

const BRAND = 'JG Designs'.split('');
const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function LoadingScreen({ isLoading }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.84, 0], delay: 0.1 }}
          className="fixed inset-0 z-[99999] bg-neutral-950 flex flex-col items-center justify-center"
        >
          {/* Letter stagger */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.055 } } }}
            className="overflow-hidden flex"
          >
            {BRAND.map((char, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 60 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: EXPO_OUT },
                  },
                }}
                className="text-[5rem] md:text-[8rem] font-display font-medium text-zinc-50 leading-none tracking-tighter"
                style={{ display: char === ' ' ? 'inline-block' : undefined, width: char === ' ' ? '0.4em' : undefined }}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8, ease: EXPO_OUT }}
            className="text-[0.65rem] text-zinc-500 uppercase tracking-[0.25em] mt-5 font-sans"
          >
            Residential Drafter + 3D Rendering Artist
          </motion.p>

          {/* Progress line */}
          <motion.div
            className="absolute bottom-10 left-10 right-10 h-px bg-zinc-800 overflow-hidden"
          >
            <motion.div
              className="h-full bg-zinc-500"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.8, ease: EXPO_OUT }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
