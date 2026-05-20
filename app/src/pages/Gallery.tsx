import { useEffect, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MenuOverlay } from '../components/Navigation';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

type GalleryItem = {
  id: number;
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
};

const curatedGalleryItems: GalleryItem[] = [
  { id: 1, src: '/img/HERO/PAEZ MODELO HOME.jpg', x: 2580, y: 150, w: 1480, h: 1048 },
  /*
  { id: 2, src: '/img/Contractors/Bello Construction & Develoment/PROJECT 01_CIENEGA/facade.jpg', x: 680, y: 260, w: 1072, h: 714 },
  { id: 3, src: '/img/Contractors/Bello Construction & Develoment/PROJECT 01_CIENEGA/master_bath_2.jpg', x: 1800, y: 460, w: 562, h: 1000 },
  */
  { id: 4, src: '/img/RENDERS/RENDER03/RENDER03_07.jpg', x: 5080, y: 1240, w: 760, h: 506 },
  { id: 5, src: '/img/Contractors/Bello Construction & Develoment/PROJECT 04_GARZA/FACADE2.jpg', x: 4300, y: 520, w: 766, h: 1270 },
  /*
  { id: 6, src: '/img/Contractors/Bello Construction & Develoment/PROJECT 01_CIENEGA/kitchen_5.jpg', x: 520, y: 1640, w: 1532, h: 1084 },
  { id: 7, src: '/img/Contractors/Bello Construction & Develoment/PROJECT 02/living_room2.jpg', x: 2170, y: 1635, w: 1840, h: 1300 },
  */
  { id: 8, src: '/img/Contractors/Bello Construction & Develoment/PROJECT 03_GRACIA/FACADE_FRONT.jpg', x: 4550, y: 2260, w: 1072, h: 714 },
  { id: 9, src: '/img/RENDERS/RENDER02/RENDER02_04.jpg', x: 880, y: 3060, w: 766, h: 1270 },
  { id: 10, src: '/img/Contractors/Bello Construction & Develoment/PROJECT 04_GARZA/KITCHEN2.jpeg', x: 2100, y: 3180, w: 1020, h: 680 },
  { id: 11, src: '/img/RENDERS/RENDER03/RENDER03_10.jpg', x: 3430, y: 3080, w: 1072, h: 604 },
  /*
  { id: 12, src: '/img/Contractors/Bello Construction & Develoment/PROJECT 01_CIENEGA/bathroom.jpg', x: 4980, y: 3620, w: 716, h: 478 },
  */
  { id: 13, src: '/img/Contractors/Bello Construction & Develoment/PROJECT 04_GARZA/LIVING.jpeg', x: 90, y: 3860, w: 766, h: 766 },
  { id: 14, src: '/img/RENDERS/RENDER03/RENDER03_04.jpg', x: 2620, y: 4240, w: 1320, h: 880 },
  /*
  { id: 15, src: '/img/Contractors/Bello Construction & Develoment/PROJECT 02/facade.jpg', x: 4420, y: 4460, w: 1072, h: 604 },
  */
];

const galleryFolderFiles = [
  /*
  'project02.jpeg',
  */
  'project03.jpeg',
  'project04.jpeg',
  'project05.jpeg',
  'project06.jpeg',
  'project07.jpeg',
  'rsmith01.jpeg',
  'showcase.jpeg',
  'spec01.jpeg',
  'spec02.jpeg',
  'spec03.jpeg',
  'spec04.jpeg',
  'spec05.jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM (10).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM (11).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM (12).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM (13).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM (3).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM (4).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM (5).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM (6).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM (7).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM (8).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM (9).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.09 PM.jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.10 PM (1).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.10 PM (10).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.10 PM (11).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.10 PM (12).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.10 PM (13).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.10 PM (14).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.10 PM (3).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.10 PM (8).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.10 PM.jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.11 PM (1).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.11 PM (2).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.11 PM (3).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.11 PM (5).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.11 PM (6).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.11 PM (8).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.11 PM (9).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.11 PM.jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.12 PM (5).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.13 PM (1).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.13 PM (10).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.13 PM (11).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.13 PM (2).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.13 PM (3).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.13 PM (4).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.13 PM (5).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.13 PM (6).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.13 PM (8).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.13 PM (9).jpeg',
  'WhatsApp Image 2025-12-10 at 7.47.13 PM.jpeg',
  'zage03.jpeg',
  'zageo2.jpeg',
];

const folderGalleryItems: GalleryItem[] = galleryFolderFiles.map((file, index) => {
  const col = index % 7;
  const row = Math.floor(index / 7);
  const isPortrait = index % 5 === 1 || index % 5 === 4;
  const isWide = index % 6 === 0;

  return {
    id: 100 + index,
    src: `/img/GALLERY/${encodeURIComponent(file)}`,
    x: 140 + col * 820 + (row % 2) * 70,
    y: 5480 + row * 680 + (col % 2) * 84,
    w: isWide ? 720 : isPortrait ? 480 : 620,
    h: isWide ? 480 : isPortrait ? 700 : 620,
  };
});

const galleryItems = [...curatedGalleryItems, ...folderGalleryItems];

export function Gallery() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const setInitialPosition = () => {
      x.set(Math.min(-window.innerWidth * 1.05, -980));
      y.set(Math.min(-window.innerHeight * 0.72, -520));
    };

    setInitialPosition();
    window.addEventListener('resize', setInitialPosition);
    return () => window.removeEventListener('resize', setInitialPosition);
  }, [x, y]);

  const mobileGalleryItems = galleryItems.slice(0, 42);

  return (
    <div className="relative min-h-screen bg-neutral-950 text-zinc-50 md:h-screen md:w-screen md:overflow-hidden">
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-neutral-950/55 px-5 py-5 backdrop-blur md:bg-transparent md:px-10 md:py-8 md:backdrop-blur-0">
        <Link
          to="/"
          className="pointer-events-auto flex items-center gap-2 overflow-hidden rounded py-1 text-sm font-medium uppercase mix-blend-difference transition-opacity duration-300 hover:opacity-60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-50/50"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <div className="pointer-events-auto flex items-center gap-2">
          <Link to="/#contact" className="template-button template-button-light group !hidden w-44 md:!flex">
            <span className="flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
              Get in touch
              <span className="template-button-dot" />
            </span>
            <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
              Get in touch
              <span className="template-button-dot" />
            </span>
          </Link>

          <button onClick={() => setIsMenuOpen(true)} aria-label="Open menu" className="template-button template-button-light group w-16 md:w-20">
            <span className="transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
              Menu
            </span>
            <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
              Menu
            </span>
          </button>
        </div>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35, ease: EXPO_OUT }}
        className="pointer-events-none fixed bottom-8 left-6 z-40 hidden max-w-[23rem] text-sm leading-[1.35] mix-blend-difference md:left-10 md:block"
      >
        A behind-the-scenes look at the process behind our projects. From site
        visits to residential renderings, this collection captures the groundwork,
        ideas, and moments that shape each design.
      </motion.div>

      <main className="px-5 pb-12 pt-28 md:hidden">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.2, ease: EXPO_OUT }}
          className="mb-8 max-w-[23rem]"
        >
          <h1 className="font-display text-[clamp(3.4rem,16vw,5rem)] font-medium uppercase leading-[0.9]">
            Gallery
          </h1>
          <p className="mt-4 text-sm leading-[1.45] text-zinc-300">
            A behind-the-scenes look at residential renderings, site visits, details,
            and ideas that shape each project.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-3">
          {mobileGalleryItems.map((item, index) => {
            const isFeature = index % 7 === 0;
            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={{ duration: 0.55, delay: Math.min(index * 0.025, 0.18), ease: EXPO_OUT }}
                className={`overflow-hidden bg-zinc-900 ${isFeature ? 'col-span-2' : ''}`}
              >
                <img
                  src={item.src}
                  alt={`JG Designs gallery image ${item.id}`}
                  className={`w-full object-cover ${isFeature ? 'aspect-[16/11]' : item.h > item.w ? 'aspect-[4/5]' : 'aspect-square'}`}
                  loading={index < 6 ? 'eager' : 'lazy'}
                  draggable={false}
                />
              </motion.figure>
            );
          })}
        </div>
      </main>

      <div className="hidden h-full w-full cursor-grab overflow-hidden active:cursor-grabbing md:block">
        <motion.div
          drag
          dragConstraints={{ left: -5200, right: 420, top: -11200, bottom: 340 }}
          dragElastic={0.06}
          dragMomentum
          dragTransition={{ bounceStiffness: 220, bounceDamping: 36 }}
          style={{ x, y }}
          className="relative h-[12400px] w-[5900px] select-none bg-neutral-950"
        >
          <div className="pointer-events-none absolute left-[2500px] top-[2060px] font-display text-[18rem] font-semibold leading-none text-zinc-900/40">
            JG
          </div>
          <div className="pointer-events-none absolute left-[3720px] top-[3920px] font-display text-[13rem] font-semibold leading-none text-zinc-900/35">
            26
          </div>

          {galleryItems.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.12 + index * 0.045, ease: EXPO_OUT }}
              className="group absolute overflow-hidden bg-zinc-900"
              style={{ left: item.x, top: item.y, width: item.w, height: item.h }}
            >
              <img
                src={item.src}
                alt={`JG Designs gallery image ${item.id}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                style={{ transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)' }}
                draggable={false}
                loading={index < 5 ? 'eager' : 'lazy'}
              />
              <div className="absolute inset-0 bg-neutral-950/0 transition-colors duration-300 group-hover:bg-neutral-950/10" />
            </motion.figure>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="pointer-events-none fixed bottom-8 right-6 z-40 hidden text-sm uppercase text-zinc-500 md:right-10 md:block"
      >
        Drag to explore
      </motion.div>
    </div>
  );
}
