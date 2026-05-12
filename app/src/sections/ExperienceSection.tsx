import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

export function ExperienceSection() {
  return (
    <section id="studio" className="section-shell">
      <ScrollReveal className="mb-10 md:mb-12">
        <h2 className="display-heading max-w-[68rem]">
          Experience
          <br />
          focused design
        </h2>
      </ScrollReveal>

      <div className="site-grid items-start">
        <ScrollReveal className="order-1 lg:col-start-5 lg:col-span-8 lg:order-none" delay={0.15}>
          <div className="image-frame aspect-[3/2]">
            <motion.img
              src="/img/Contractors/Bello Construction & Develoment/PROJECT 01/kitchen_4.jpg"
              alt="Residential drafting and rendering by JG Designs"
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.7, ease: EXPO_OUT }}
            />
          </div>
        </ScrollReveal>

        <div className="order-2 lg:col-start-5 lg:col-span-4 lg:order-none">
          <StaggerContainer className="space-y-6" staggerDelay={0.09}>
            <StaggerItem>
              <p className="body-copy">
                We draft homes for real life. No matter the scale of the project,
                our down-to-earth approach stays the same. We listen first, then
                shape the floor plans, elevations, and renderings around how you
                live, move, and imagine the finished space.
              </p>
            </StaggerItem>

            <StaggerItem>
              <p className="body-copy">
                We work closely with clients right from the start, with clear
                communication and practical guidance along the way. We also coordinate
                with builders, consultants, and other partners so each drawing set is
                clear, buildable, and ready for the next step.
              </p>
            </StaggerItem>

            <StaggerItem>
              <p className="body-copy">
                While our aesthetic is recognisable, each project develops its own
                shape and character through careful residential drafting, detailed
                documentation, and 3D visuals that help clients see the home before
                it is built.
              </p>
            </StaggerItem>

            <StaggerItem>
              <a href="#" className="template-button group mt-4">
                <span className="flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
                  Learn more about our studio
                  <span className="template-button-dot" />
                </span>
                <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
                  Learn more about our studio
                  <span className="template-button-dot" />
                </span>
              </a>
            </StaggerItem>
          </StaggerContainer>
        </div>

        <ScrollReveal className="hidden lg:col-start-12 lg:col-span-1 lg:block" delay={0.2}>
          <span className="section-label">(Our Studio)</span>
        </ScrollReveal>
      </div>
    </section>
  );
}
