import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MenuOverlay } from '../components/Navigation';
import { projects } from '../data/projects';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const navItems = [
  { to: '/works', label: 'Works' },
  // { to: '/#studio', label: 'Studio' },
  { to: '/process', label: 'Process' },
  { to: '/gallery', label: 'Gallery' },
];

export function Works() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [maxScroll, setMaxScroll] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: scrollerRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxScroll]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollPercent(maxScroll > 0 ? Math.round(latest * 100) : 100);
  });

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;

      const sidePadding = window.innerWidth >= 768 ? 40 : 24;
      const visibleWidth = window.innerWidth - sidePadding * 2;
      const overflow = Math.ceil(track.scrollWidth - visibleWidth);

      setMaxScroll(Math.max(0, overflow));
      setScrollPercent(overflow > 0 ? 0 : 100);
    };

    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <div className="min-h-screen bg-zinc-50 text-neutral-950">
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <WorksHeader onMenuOpen={() => setIsMenuOpen(true)} />

      <main className="px-5 pb-12 pt-28 md:hidden">
        <div className="mb-8 flex items-end justify-between gap-4">
          <motion.h1
            initial={{ y: 44, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.2, ease: EXPO_OUT }}
            className="font-display text-[clamp(3.5rem,18vw,5rem)] font-medium uppercase leading-[0.9] tracking-normal"
          >
            Works
          </motion.h1>
          <div className="flex shrink-0 flex-col items-end text-xs uppercase leading-snug text-neutral-600">
            <span>({String(projects.length).padStart(2, '0')})</span>
            <Link to="/gallery" className="transition-opacity duration-200 hover:opacity-60">
              Gallery
            </Link>
          </div>
        </div>

        <div className="grid gap-9">
          {projects.map((work, index) => (
            <MobileWorkCard key={work.name} work={work} index={index} />
          ))}
        </div>
      </main>

      <main ref={scrollerRef} className="relative hidden md:block" style={{ height: `calc(100vh + ${maxScroll}px)` }}>
        <section className="sticky top-0 flex h-screen items-center overflow-hidden px-6 py-10 md:px-10">
          <motion.div ref={trackRef} style={{ x }} className="absolute left-6 top-1/2 flex -translate-y-1/2 items-end gap-4 md:left-10">
            {projects.map((work, index) => (
              <WorkCard key={work.name} work={work} index={index} />
            ))}
          </motion.div>

          <div className="absolute inset-x-6 bottom-9 flex items-end justify-between gap-5 md:inset-x-10">
            <div className="overflow-hidden pr-2">
              <motion.h1
                initial={{ y: 90, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.35, ease: EXPO_OUT }}
                className="font-display text-[clamp(5rem,8vw,7.65rem)] font-medium uppercase leading-[0.9] tracking-normal"
              >
                Works
              </motion.h1>
            </div>

            <div className="hidden items-center gap-4 text-sm uppercase md:flex">
              <span>{maxScroll > 0 ? 'Scroll down to explore' : 'All projects visible'}</span>
              <span>
                (
                <span>{String(scrollPercent).padStart(2, '0')}</span>
                %)
              </span>
            </div>

            <div className="flex w-32 flex-col items-end text-sm uppercase">
              <Link to="/gallery" className="transition-opacity duration-200 hover:opacity-60">
                In progress
              </Link>
              <Link to="/gallery" className="transition-opacity duration-200 hover:opacity-60">
                Archive
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function WorksHeader({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 bg-zinc-50/90 px-5 py-5 backdrop-blur md:bg-transparent md:px-10 md:py-8 md:backdrop-blur-0">
      <div className="relative flex items-center justify-between">
        <Link
          to="/"
          className="pointer-events-auto font-display text-2xl font-medium leading-none tracking-normal text-neutral-950 md:text-5xl"
        >
          JG Designs
        </Link>

        <nav className="pointer-events-auto absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm font-semibold uppercase text-neutral-950 xl:flex">
          {navItems.map((item, index) => (
            <span key={item.label} className="flex items-center gap-2">
              <Link to={item.to} className="group relative overflow-hidden py-1 focus-visible:outline-none">
                <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
                  {item.label}
                </span>
                <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                  {item.label}
                </span>
              </Link>
              {index < navItems.length - 1 && <span>,</span>}
            </span>
          ))}
        </nav>

        <div className="pointer-events-auto flex items-center gap-2">
          <Link to="/#contact" className="template-button group !hidden w-44 md:!flex">
            <span className="flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
              Get in touch
              <span className="template-button-dot" />
            </span>
            <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
              Get in touch
              <span className="template-button-dot" />
            </span>
          </Link>

          <button onClick={onMenuOpen} aria-label="Open menu" className="template-button template-button-light group w-16 md:w-20">
            <span className="transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
              Menu
            </span>
            <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
              Menu
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

function WorkCard({ work, index }: { work: { name: string; thumbnail: string; ratio: string; slug: string }; index: number }) {
  const isPortrait = work.ratio === 'portrait';

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.1 + index * 0.045, ease: EXPO_OUT }}
      className={`shrink-0 ${isPortrait ? 'w-[17.5rem]' : 'w-[18rem]'}`}
    >
      <Link to={`/project/${work.slug}`} className="group block focus-visible:outline-none">
        <div className={`image-frame mb-3 ${isPortrait ? 'aspect-[0.736/1]' : 'aspect-[16/11]'}`}>
          <img src={work.thumbnail} alt={work.name} draggable={false} />
        </div>
        <div className="flex items-center justify-between text-sm uppercase">
          <span>{work.name}</span>
        </div>
      </Link>
    </motion.div>
  );
}

function MobileWorkCard({ work, index }: { work: { name: string; thumbnail: string; ratio: string; slug: string }; index: number }) {
  const isPortrait = work.ratio === 'portrait';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 0.6, delay: Math.min(index * 0.04, 0.22), ease: EXPO_OUT }}
    >
      <Link to={`/project/${work.slug}`} className="group block focus-visible:outline-none">
        <div className={`image-frame mb-3 ${isPortrait ? 'aspect-[0.82/1]' : 'aspect-[16/11]'}`}>
          <img src={work.thumbnail} alt={work.name} draggable={false} loading={index < 2 ? 'eager' : 'lazy'} />
        </div>
        <div className="flex items-center justify-between gap-4 text-sm uppercase">
          <span className="min-w-0 truncate">{work.name}</span>
          <span className="shrink-0 text-neutral-500">View</span>
        </div>
      </Link>
    </motion.article>
  );
}
