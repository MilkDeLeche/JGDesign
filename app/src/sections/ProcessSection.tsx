import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function ProcessSection() {
  return (
    <section id="process" className="section-shell">
      <div className="site-grid items-start">
        <div className="lg:col-span-3">
          <ScrollReveal>
            <span className="section-label mb-4">(Our Process)</span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="image-frame aspect-square">
              <motion.img
                src="/img/RENDERS/RENDER03/RENDER03_06.jpg"
                alt="Residential drafting process by JG Designs"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.7, ease: EXPO_OUT }}
              />
            </div>
          </ScrollReveal>
        </div>

        <div className="lg:col-start-5 lg:col-span-8">
          <StaggerContainer className="space-y-10" staggerDelay={0.1}>
            <StaggerItem>
              <p className="large-copy max-w-[72rem]">
                <span className="ml-[clamp(2rem,8vw,6rem)]">Our</span> approach
                at JG Designs is designed to make your journey from concept sketches
                to permit-ready residential plans as clear and smooth as possible.
              </p>
            </StaggerItem>

            <StaggerItem>
              <p className="large-copy max-w-[72rem]">
                With our 6-stage process, we prioritise clarity, collaboration,
                and your unique vision. At every step, we'll keep you informed,
                inspired, and involved.
              </p>
            </StaggerItem>

            <StaggerItem>
              <a href="/process" className="template-button group">
                <span className="flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
                  Get to know our process
                  <span className="template-button-dot" />
                </span>
                <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                  Get to know our process
                  <span className="template-button-dot" />
                </span>
              </a>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
