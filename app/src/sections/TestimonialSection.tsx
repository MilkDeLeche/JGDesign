import { motion } from 'framer-motion';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

interface TestimonialSectionProps {
  primaryImage?: string;
  secondaryImage?: string;
}

export function TestimonialSection({
  primaryImage = '/img/Contractors/Bello Construction & Develoment/PROJECT 02/facade.jpg',
  secondaryImage = '/img/Contractors/Bello Construction & Develoment/PROJECT 01/living_room.jpg',
}: TestimonialSectionProps) {
  return (
    <section className="section-shell">
      <ScrollReveal>
        <span className="section-label mb-4">(Hear from our client)</span>
      </ScrollReveal>

      <div className="site-grid">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <ScrollReveal delay={0.1}>
            <div className="image-frame aspect-[3/2]">
              <motion.img
                src={primaryImage}
                alt="Sidney House exterior"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.7, ease: EXPO_OUT }}
              />
            </div>
          </ScrollReveal>

          <StaggerContainer className="max-w-[44rem] space-y-5" staggerDelay={0.1}>
            <StaggerItem>
              <blockquote className="text-xl leading-[1.28] text-neutral-950 md:text-2xl">
                "From the initial meeting I was impressed by the genuine enthusiasm
                and willingness to engage with the ideas in my brief. Johnny Hyde
                and the JG Designs team engendered confidence. They cared about the
                project; throughout the design process they listened and interacted
                in a positive and professional, but relaxed way.
              </blockquote>
            </StaggerItem>

            <StaggerItem>
              <blockquote className="text-xl leading-[1.28] text-neutral-950 md:text-2xl">
                As they explored design ideas, they welcomed my contributions and
                encouraged feedback. Consequently, I had no doubt that JG Designs
                would deliver a design to meet my dreams and also my budget."
              </blockquote>
            </StaggerItem>

            <StaggerItem>
              <div className="pt-4 text-sm uppercase text-neutral-950">
                <p>Carmen</p>
                <p>Homeowner of Sidney</p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>

        <div className="lg:col-start-8 lg:col-span-5">
          <ScrollReveal delay={0.2}>
            <motion.a href="#" className="group block focus-visible:outline-none" whileHover="hover">
              <div className="image-frame aspect-[2.25/3]">
                <motion.img
                  src={secondaryImage}
                  alt="Sidney House interior"
                  variants={{ hover: { scale: 1.04 } }}
                  transition={{ duration: 0.7, ease: EXPO_OUT }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-4 text-sm uppercase text-neutral-950">
                <div className="flex items-center gap-6">
                  <span>(2023)</span>
                  <span>Sidney House</span>
                </div>
                <span>View project</span>
              </div>
            </motion.a>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
