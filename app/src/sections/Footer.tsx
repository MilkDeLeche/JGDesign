import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Works', href: '/works' },
  { label: 'Process', href: '/process' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '#contact' },
];

export function Footer({ imageSrc = '/img/Contractors/Bello Construction & Develoment/PROJECT 04/FACADE2.jpg' }: { imageSrc?: string }) {
  return (
    <footer className="border-t border-zinc-300 bg-zinc-50 px-5 pb-7 pt-9 font-sans md:px-10">
      <div className="site-grid mb-20 lg:mb-32">
        <div className="lg:col-span-3">
          <ScrollReveal>
            <div className="image-frame mb-5 aspect-[2/2.5]">
              <motion.img
                src={imageSrc}
                alt="JG Designs featured project"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.7, ease: EXPO_OUT }}
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="font-display text-[clamp(4rem,22vw,6rem)] font-semibold leading-[0.85] tracking-normal text-neutral-950 md:text-[clamp(4rem,12vw,10rem)]">
              JG
            </div>
          </ScrollReveal>
        </div>

        <div className="lg:col-start-5 lg:col-end-9">
          <ScrollReveal delay={0.1}>
            <div className="section-label mb-4">(Navigation)</div>
          </ScrollReveal>

          <StaggerContainer className="flex flex-col" staggerDelay={0.04}>
            {navLinks.map((link) => (
              <StaggerItem key={link.label}>
                <a href={link.href} className="group relative inline-block overflow-hidden pr-1 focus-visible:outline-none">
                  <span className="block font-display text-[clamp(1.65rem,9vw,2.35rem)] font-medium leading-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%] group-hover:opacity-0 md:text-[clamp(2rem,3.7vw,3.38rem)]">
                    {link.label}
                  </span>
                  <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-start font-display text-[clamp(1.65rem,9vw,2.35rem)] font-medium leading-[1.06] text-neutral-500 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0 md:text-[clamp(2rem,3.7vw,3.38rem)]">
                    {link.label}
                  </span>
                </a>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        <div className="lg:col-start-9 lg:col-end-13">
          <ScrollReveal delay={0.15}>
            <div className="mb-20">
              <div className="section-label mb-4">(Acknowledgement)</div>
              <p className="max-w-sm text-sm leading-relaxed text-neutral-700">
                We respectfully acknowledge the local community of Brownsville,
                Texas. We take pride in building homes and relationships that last
                generations within our great city.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div>
              <div className="section-label mb-4">(Info)</div>
              <div className="space-y-1 text-sm text-neutral-700">
                <div>A: Brownsville, TX</div>
                <div>E: info@jgdesigns.com</div>
                <div>
                  P:{' '}
                  <a
                    href="tel:+19565960015"
                    className="transition-colors duration-200 hover:text-neutral-950"
                  >
                    +1 (956) 596-0015
                  </a>
                </div>
                <div>H: Monday to Friday, 8:30am - 5:00pm</div>
              </div>
              <img
                src="/img/LOGO/logoblk.png"
                alt="JG Designs logo"
                className="mt-8 h-auto w-[min(14rem,70vw)] md:w-[257px]"
                loading="lazy"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 pt-5 text-sm uppercase text-neutral-500 md:grid-cols-12">
        <div className="flex flex-col gap-1 md:col-span-4">
          <div className="text-neutral-950">© 2026 JG Designs</div>
          <div>Brownsville, TX, we are closed</div>
        </div>

        <div className="hidden md:col-span-4 md:block" />

        <div className="flex flex-col gap-1 md:col-span-4 md:flex-row md:items-end md:justify-between">
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="w-fit transition-colors duration-200 hover:text-neutral-950">
            Instagram
          </a>
          <div>
            Site by MODO
          </div>
        </div>
      </div>
    </footer>
  );
}
