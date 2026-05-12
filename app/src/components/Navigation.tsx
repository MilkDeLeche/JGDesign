import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

interface NavigationProps {
  onMenuOpen: () => void;
}

const navItems = [
  { to: '/works', label: 'Works' },
  { to: '/#studio', label: 'Studio' },
  { to: '/process', label: 'Process' },
  { to: '/gallery', label: 'Gallery' },
];

export function Navigation({ onMenuOpen }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4, ease: EXPO_OUT }}
      className="fixed inset-x-0 top-0 z-50 px-6 py-8 md:px-10"
    >
      <div className="relative flex items-center justify-between">
        <Link
          to="/"
          className={`font-display text-2xl font-medium leading-none tracking-normal transition-all duration-500 md:text-5xl ${
            isScrolled ? 'pointer-events-none opacity-0 text-neutral-950' : 'opacity-100 text-zinc-50'
          }`}
        >
          JG Designs
        </Link>

        <nav
          className={`absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm font-semibold uppercase transition-all duration-500 xl:flex ${
            isScrolled ? 'pointer-events-none opacity-0 text-neutral-950' : 'opacity-100 text-zinc-50'
          }`}
        >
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

        <div className="z-10 flex items-center gap-2">
          <Link to="/#contact" className="template-button group hidden w-44 md:flex">
            <span className="flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
              Get in touch
              <span className="template-button-dot" />
            </span>
            <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
              Get in touch
              <span className="template-button-dot" />
            </span>
          </Link>

          <button onClick={onMenuOpen} aria-label="Open menu" className="template-button template-button-light group w-20">
            <span className="transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
              Menu
            </span>
            <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
              Menu
            </span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: 'Home', to: '/' },
  { label: 'Works', to: '/works' },
  { label: 'Studio', to: '/#studio' },
  { label: 'Process', to: '/process' },
  { label: 'Gallery', to: '/gallery' },
];

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)' }}
          animate={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
          exit={{ clipPath: 'polygon(100% 0%, 100% 0%, 100% 100%, 100% 100%)' }}
          transition={{ duration: 0.65, ease: EXPO_OUT }}
          className="fixed inset-0 z-[100] bg-neutral-950"
        >
          <div className="flex h-full flex-col justify-between p-6 md:p-10">
            <div className="flex items-center justify-between">
              <Link to="/" onClick={onClose} className="font-display text-3xl font-medium leading-none text-zinc-50 md:text-5xl">
                JG Designs
              </Link>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="flex items-center gap-2 rounded p-1 text-sm uppercase text-zinc-50 transition-all hover:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-50/50"
              >
                <X className="h-4 w-4" />
                Close
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.45, delay: 0.08 + index * 0.07, ease: EXPO_OUT }}
                  className="w-fit"
                >
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className="group relative inline-flex overflow-hidden font-display text-5xl font-medium uppercase leading-none tracking-normal text-zinc-50 focus-visible:outline-none md:text-7xl lg:text-[4.65rem]"
                  >
                    <span className="transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%] group-hover:opacity-0">
                      {item.label}
                    </span>
                    <span className="absolute inset-0 flex -translate-y-[200%] items-start justify-start text-zinc-300 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-col justify-between gap-4 text-sm uppercase tracking-normal text-zinc-500 md:flex-row md:items-center">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-zinc-200">
                Instagram
              </a>
              <div className="flex gap-6">
                <a href="#" className="transition-colors duration-200 hover:text-zinc-200">
                  Privacy policy
                </a>
                <a href="#" className="transition-colors duration-200 hover:text-zinc-200">
                  Terms of service
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
