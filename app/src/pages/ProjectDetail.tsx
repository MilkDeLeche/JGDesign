import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link, Navigate, useParams } from 'react-router-dom';
import { MenuOverlay } from '../components/Navigation';
import { Footer } from '../sections/Footer';
import { getNextProject, getProject } from '../data/projects';

const EXPO_OUT = [0.16, 1, 0.3, 1] as const;

const navItems = [
  { to: '/works', label: 'Works' },
  // { to: '/#studio', label: 'Studio' },
  { to: '/process', label: 'Process' },
  { to: '/gallery', label: 'Gallery' },
];

export function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  if (!project) {
    return <Navigate to="/works" replace />;
  }

  const nextProject = getNextProject(project.slug);

  return (
    <div className="min-h-screen bg-zinc-50 text-neutral-950">
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <ProjectHeader onMenuOpen={() => setIsMenuOpen(true)} />

      <main>
        <section className="relative overflow-hidden bg-neutral-950 text-zinc-50">
          <div className="absolute inset-x-0 top-0 h-[82svh] overflow-hidden md:h-screen">
            <img src={project.hero} alt={`${project.name} hero`} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-neutral-950/50" />
          </div>

          <div className="relative flex min-h-[88svh] flex-col justify-end px-5 pb-8 pt-28 md:min-h-screen md:px-10 md:pb-10 md:pt-32">
            <motion.div
              initial={{ opacity: 0, y: 72 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, ease: EXPO_OUT }}
              className="mb-10 max-w-[78rem] md:mb-20"
            >
              <h1 className="font-display text-[clamp(2.95rem,15vw,4.5rem)] font-medium uppercase leading-[0.96] tracking-normal md:text-[clamp(4.5rem,10vw,9.5rem)]">
                {project.name}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.28, ease: EXPO_OUT }}
              className="site-grid gap-2 text-xs uppercase md:text-sm"
            >
              <div className="col-span-6 overflow-hidden">{project.location}</div>
              <div className="col-span-3 hidden overflow-hidden md:block">{project.country}</div>
              <div className="col-span-6 text-right md:col-span-3">(Scroll to explore)</div>
            </motion.div>
          </div>

          <div className="relative site-grid gap-y-12 px-5 pb-16 pt-12 md:px-10 md:pb-24 md:pt-24">
            <div className="col-span-12 md:col-span-6" />

            <div className="col-span-12 md:col-span-6">
              <p className="max-w-[34rem] text-xl leading-[1.28] text-zinc-50 md:text-[1.6rem] md:leading-[1.24]">
                A focused record of the project, from the first exterior read through the rooms and details that define the finished space.
              </p>
            </div>

            <div className="col-span-12 grid gap-x-10 gap-y-12 md:col-start-7 md:col-span-6 md:grid-cols-2">
              <ProjectStat label="Date Completed" value={project.year} />
              <ProjectStat label="Project Type" value={project.type} />
              <ProjectStat label="Collaborators" value={project.collaborators} />
              <ProjectStat label="Photography" value={project.photography} />
            </div>
          </div>
        </section>

        <section className="px-5 py-5 md:px-10 md:py-10">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {project.images.map((image) => (
              <figure key={image.src} className={image.span ?? 'lg:col-span-6'}>
                <div className={`image-frame ${image.aspect ?? 'aspect-[4/5]'}`}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                </div>
              </figure>
            ))}
          </div>
        </section>

        <section className="border-t-2 border-zinc-300 px-5 py-10 md:px-10">
          <div className="mb-12 flex items-center justify-between text-sm uppercase md:mb-24">
            <span>(Next Project)</span>
            <Link to="/works" className="transition-opacity duration-200 hover:opacity-60">
              Back to works
            </Link>
          </div>

          <div className="mx-auto flex max-w-[68rem] flex-col items-center text-center">
            <h2 className="font-display text-[clamp(2.75rem,14vw,4.1rem)] font-medium uppercase leading-[0.96] tracking-normal md:text-[clamp(3.8rem,9vw,9.5rem)]">
              {nextProject.name}
            </h2>
            <Link to={`/project/${nextProject.slug}`} className="group mt-8 block w-full max-w-[42rem] focus-visible:outline-none">
              <div className="image-frame aspect-[3/2]">
                <img src={nextProject.thumbnail} alt={nextProject.name} loading="lazy" />
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function ProjectStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="text-xl leading-6 text-zinc-300">{label}</div>
      <div className="text-sm uppercase text-zinc-50">{value}</div>
    </div>
  );
}

function ProjectHeader({ onMenuOpen }: { onMenuOpen: () => void }) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-5 py-5 text-zinc-50 md:px-10 md:py-8">
      <div className="relative flex items-center justify-between">
        <Link to="/" className="pointer-events-auto font-display text-2xl font-medium leading-none tracking-normal md:text-5xl">
          JG Designs
        </Link>

        <nav className="pointer-events-auto absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 text-sm font-semibold uppercase xl:flex">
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
          <Link to="/#contact" className="template-button group !hidden w-44 bg-zinc-50 text-neutral-950 md:!flex">
            <span className="flex items-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-[200%]">
              Get in touch
              <span className="h-2 w-2 rounded-full border-2 border-neutral-950" />
            </span>
            <span className="absolute inset-0 flex -translate-y-[200%] items-center justify-center gap-3 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0">
              Get in touch
              <span className="h-2 w-2 rounded-full border-2 border-neutral-950" />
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
