import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MenuOverlay } from '../components/Navigation';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import { CTASection } from '../sections/CTASection';
import { Footer } from '../sections/Footer';
import { TestimonialSection } from '../sections/TestimonialSection';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const navItems = [
  { to: '/works', label: 'Works' },
  { to: '/#studio', label: 'Studio' },
  { to: '/process', label: 'Process' },
  { to: '/gallery', label: 'Gallery' },
];

const processStages = [
  {
    id: '01',
    title: 'Concept Sketches',
    image: '/images/process-sketch.jpg',
    description: "We kick off with a site visit and creative consultation to define your vision, style, and functional needs. We'll also uncover new opportunities and potential limitations. Based on this, we craft a series of hand-drawn design sketches to provide an initial visual concept that reflects your brief. Through collaboration and refinement, we shape the concept to align with your goals, timeline, and budget.",
  },
  {
    id: '02',
    title: 'Drafting Development',
    image: '/images/process-development.jpg',
    description: "Here we take the initial sketches and fill in all the glorious details, including building material selections, inside-to-outside interfaces, floor plans, layouts, indicative joinery design and spatial flow. Our team will craft detailed digital 2D drawings and a 3D model that bring the look, feel and layout of your home to life.",
  },
  {
    id: '03',
    title: 'Permit Coordination',
    image: '/images/process-application.jpg',
    description: "Not all projects will require a development application with Council. If yours does, we will coordinate the entire process, including sourcing input from town planners, gathering documentation and information from consultants, preparing and submitting the application, and managing information requests and follow-ups with Council.",
  },
  {
    id: '04',
    title: '3D Renderings',
    image: '/images/process-interior.jpg',
    description: "Here we turn the drafting work into clear 3D visuals that communicate the massing, materials, light, and overall feel of your home. These renderings help you understand the design before construction conversations begin.",
  },
  {
    id: '05',
    title: 'Permit-ready plans + documentation',
    image: '/images/process-approval.jpg',
    description: "Most residential projects need clear documentation before construction can begin. We help prepare organized drawing packages, coordinate needed consultant information, and keep revisions moving so the plans are ready for review.",
  },
  {
    id: '06',
    title: 'Construction plans + documentation',
    image: '/images/process-construction.jpg',
    description: "With all the design details finalised and building approvals squared away, we turn our attention to creating construction plans, drawings and documents that will guide your builders and tradespeople in bringing the intended designs to life. We'll collaborate and coordinate with the entire team to ensure every element is fully resolved and communicated in detail.",
  },
];

export function Process() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <div className="min-h-screen bg-zinc-50 text-neutral-950">
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <ProcessHeader onMenuOpen={() => setIsMenuOpen(true)} />

      <main>
        <ProcessHero />
        <ApproachSection />
        <OverviewBanner />
        <StageStack />
        <TestimonialSection
          primaryImage="/images/testimonial-exterior.jpg"
          secondaryImage="/images/testimonial-interior.jpg"
        />
        <CTASection />
      </main>

      <Footer imageSrc="/images/footer-image.jpg" />
    </div>
  );
}

function ProcessHeader({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-50 px-5 py-5 md:px-10 md:py-8">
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

        <div className="pointer-events-auto fixed right-5 top-5 z-50 flex items-center gap-2 md:right-10 md:top-8">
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

function ProcessHero() {
  return (
    <section className="flex min-h-[100dvh] items-end px-5 pb-8 pt-36 md:px-10 md:pb-9 md:pt-48">
      <div className="w-full">
        <div className="site-grid mb-9 items-start">
          <ScrollReveal className="lg:col-span-4">
            <span className="section-label">(Process)</span>
          </ScrollReveal>

          <div className="lg:col-start-5 lg:col-span-7">
            <StaggerContainer staggerDelay={0.08}>
              <StaggerItem>
                <h1 className="large-copy">Great residential drafting isn't just about</h1>
              </StaggerItem>
              <StaggerItem>
                <h1 className="large-copy">talent and experience, but</h1>
              </StaggerItem>
              <StaggerItem>
                <h1 className="large-copy">clear drawings and strong communication.</h1>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>

        <ScrollReveal className="site-grid" delay={0.25}>
          <div className="image-frame aspect-[16/11] lg:col-start-5 lg:col-span-8">
            <motion.img
              src="/images/process-hero.jpg"
              alt="JG Designs process"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.7, ease: EXPO_OUT }}
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ApproachSection() {
  return (
    <section className="px-5 pb-16 pt-10 md:px-10 md:pb-20">
      <div className="site-grid items-start">
        <ScrollReveal className="lg:col-span-4">
          <span className="section-label">(Our Approach)</span>
        </ScrollReveal>

        <div className="lg:col-span-4">
          <StaggerContainer className="space-y-7" staggerDelay={0.09}>
            <StaggerItem>
              <p className="body-copy">
                You can expect our team to expertly guide your project and work
                closely with you at every stage from delivering the initial design
                concepts to achieving a final build that goes beyond your aspirations.
              </p>
            </StaggerItem>

            <StaggerItem>
              <p className="body-copy">
                We begin with a meeting to discuss your project's practical details,
                vision, and ideas. Following this, we'll prepare a detailed proposal
                to formalise our collaboration.
              </p>
            </StaggerItem>

            <StaggerItem>
              <a href="/#contact" className="template-button group">
                <span className="flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
                  Send us an enquiry
                  <span className="template-button-dot" />
                </span>
                <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                  Send us an enquiry
                  <span className="template-button-dot" />
                </span>
              </a>
            </StaggerItem>
          </StaggerContainer>
        </div>

        <ScrollReveal className="hidden justify-self-end lg:col-start-12 lg:block" delay={0.1}>
          <span className="section-label">©2026</span>
        </ScrollReveal>
      </div>
    </section>
  );
}

function OverviewBanner() {
  return (
    <section className="relative h-[82dvh] overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/process-overview.jpg" alt="Process overview" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-neutral-950/50" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-between px-6 py-9 md:px-10">
        <h2 className="display-heading max-w-[72rem] text-zinc-50">
          Overview of our 6-stage process
        </h2>
        <div className="display-heading text-right text-zinc-50">(↓)</div>
      </div>
    </section>
  );
}

function StageStack() {
  return (
    <section className="bg-neutral-950">
      {processStages.map((stage, index) => (
        <article
          key={stage.id}
          className="border-t-2 border-zinc-300 bg-zinc-50 md:sticky"
          style={{ top: `${index * 16}px` }}
        >
          <div className="site-grid px-5 pb-16 pt-10 md:min-h-[82dvh] md:px-10 md:pb-32 md:pt-14">
            <ScrollReveal className="lg:col-span-4">
              <div className="display-heading">({stage.id})</div>
            </ScrollReveal>

            <div className="flex flex-col gap-6 lg:col-start-5 lg:col-span-8">
              <ScrollReveal delay={0.08}>
                <h2 className="font-display text-[clamp(2.35rem,12vw,3.4rem)] font-medium uppercase leading-[0.96] tracking-normal text-neutral-950 md:text-[clamp(3.2rem,6.3vw,5.88rem)]">
                  {stage.title}
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.14}>
                <div className="image-frame aspect-[4/3] max-w-[77rem] md:aspect-[16/8]">
                  <motion.img
                    src={stage.image}
                    alt={stage.title}
                    initial={{ scale: 1.06 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.0, ease: EXPO_OUT }}
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <p className="max-w-[43rem] text-base leading-[1.35] text-neutral-950 md:text-xl md:leading-[1.25]">
                  {stage.description}
                </p>
              </ScrollReveal>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
