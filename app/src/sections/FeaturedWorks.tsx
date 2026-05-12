import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../components/ScrollReveal';
import { projects } from '../data/projects';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const featuredLayout = [
  { span: 'lg:col-span-6', ratio: 'aspect-[0.736/1]', row: '' },
  { span: 'lg:col-start-7 lg:col-span-6', ratio: 'aspect-[16/11]', row: 'lg:self-start' },
  { span: 'lg:col-span-5', ratio: 'aspect-[0.736/1]', row: '' },
  { span: 'lg:col-start-7 lg:col-span-6', ratio: 'aspect-[16/11]', row: 'lg:self-start' },
  { span: 'lg:col-span-6', ratio: 'aspect-[0.736/1]', row: '' },
];

export function FeaturedWorks() {
  return (
    <section id="works" className="section-shell pt-10 md:pt-16">
      <ScrollReveal className="mb-12 md:mb-16">
        <h2 className="display-heading w-full">
          <span className="block">Featured</span>
          <span className="flex items-baseline justify-between gap-5">
            <span className="ml-[clamp(0rem,24vw,24rem)]">Works</span>
            <span>(05)</span>
          </span>
        </h2>
      </ScrollReveal>

      <StaggerContainer className="grid grid-cols-1 gap-y-16 md:gap-y-24 lg:grid-cols-12 lg:gap-x-4 lg:gap-y-32" staggerDelay={0.08}>
        {projects.map((project, index) => {
          const layout = featuredLayout[index] ?? featuredLayout[0];
          return (
          <StaggerItem key={project.id} className={`${layout.span} ${layout.row}`}>
            <ProjectCard project={project} ratio={layout.ratio} />
          </StaggerItem>
          );
        })}
      </StaggerContainer>

      <ScrollReveal className="mt-16 flex justify-center md:mt-24" delay={0.3}>
        <a href="/works" className="template-button group">
          <span className="flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
            View all works
            <span className="template-button-dot" />
          </span>
          <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
            View all works
            <span className="template-button-dot" />
          </span>
        </a>
      </ScrollReveal>
    </section>
  );
}

interface Project {
  id: number;
  slug: string;
  name: string;
  year: string;
  thumbnail: string;
}

function ProjectCard({ project, ratio }: { project: Project; ratio: string }) {
  return (
    <motion.div className="group block focus-visible:outline-none" whileHover="hover">
      <Link to={`/project/${project.slug}`} className="block">
      <div className={`image-frame mb-3 ${ratio}`}>
        <motion.img
          src={project.thumbnail}
          alt={project.name}
          variants={{ hover: { scale: 1.04 } }}
          transition={{ duration: 0.7, ease: EXPO_OUT }}
        />
      </div>

      <div className="flex items-center justify-between gap-4 text-sm uppercase text-neutral-950">
        <div className="flex min-w-0 items-center gap-6">
          <span className="tabular-nums">({String(project.id).padStart(2, '0')})</span>
          <span className="truncate">{project.name}</span>
        </div>
        <span className="relative inline-grid shrink-0 overflow-hidden text-neutral-500 [grid-template-areas:'stack'] [&>*]:[grid-area:stack]">
          <span className="invisible whitespace-nowrap" aria-hidden>
            View project
          </span>
          <span className="flex items-center justify-end transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
            {project.year}
          </span>
          <span className="flex -translate-y-[200%] items-center justify-end whitespace-nowrap text-neutral-950 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
            View project
          </span>
        </span>
      </div>
      </Link>
    </motion.div>
  );
}
