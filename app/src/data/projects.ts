export interface ProjectImage {
  src: string;
  alt: string;
  span?: string;
  aspect?: string;
}

export interface Project {
  id: number;
  slug: string;
  name: string;
  year: string;
  location: string;
  country: string;
  type: string;
  collaborators: string;
  photography: string;
  hero: string;
  thumbnail: string;
  ratio: 'portrait' | 'landscape';
  images: ProjectImage[];
}

const belloBase = '/img/Contractors/Bello Construction & Develoment';
const heroBase = '/img/HERO';

export const projects: Project[] = [
  {
    id: 1,
    slug: 'modern-residence',
    name: 'Modern Residence',
    year: '2026',
    location: 'Concept Residence',
    country: 'United States',
    type: 'Residential Design',
    collaborators: 'JG Designs',
    photography: 'Render',
    hero: `${heroBase}/MAIN_RENDER.jpg`,
    thumbnail: `${heroBase}/MAIN_RENDER.jpg`,
    ratio: 'portrait',
    images: [
      { src: `${heroBase}/MAIN_RENDER.jpg`, alt: 'Modern Residence exterior render', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${heroBase}/hero-custom-front.jpeg`, alt: 'Modern Residence front elevation render', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
    ],
  },
  {
    id: 2,
    slug: 'bello-project-01',
    name: 'Bello Project 01',
    year: '2026',
    location: 'Residential Interior',
    country: 'United States',
    type: 'Interior Design',
    collaborators: 'Bello Construction & Development',
    photography: 'Client Supplied',
    hero: `${belloBase}/PROJECT 01/facade.jpg`,
    thumbnail: `${belloBase}/PROJECT 01/facade.jpg`,
    ratio: 'landscape',
    images: [
      { src: `${belloBase}/PROJECT 01/facade.jpg`, alt: 'Project 01 facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 01/kitchen.jpg`, alt: 'Project 01 kitchen', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01/kitchen_2.jpg`, alt: 'Project 01 kitchen view two', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01/kitchen_3.jpg`, alt: 'Project 01 kitchen view three', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 01/dining.jpg`, alt: 'Project 01 dining room', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01/living_room.jpg`, alt: 'Project 01 living room', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01/master_bathroom.jpg`, alt: 'Project 01 master bathroom', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 01/master_bath_2.jpg`, alt: 'Project 01 master bath detail', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01/master_closet.jpg`, alt: 'Project 01 master closet', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01/bathroom.jpg`, alt: 'Project 01 bathroom', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01/utility.jpg`, alt: 'Project 01 utility room', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
    ],
  },
  {
    id: 3,
    slug: 'bello-project-02',
    name: 'Bello Project 02',
    year: '2026',
    location: 'Residential Interior',
    country: 'United States',
    type: 'Interior Design',
    collaborators: 'Bello Construction & Development',
    photography: 'Client Supplied',
    hero: `${belloBase}/PROJECT 02/facade.jpg`,
    thumbnail: `${belloBase}/PROJECT 02/facade.jpg`,
    ratio: 'landscape',
    images: [
      { src: `${belloBase}/PROJECT 02/facade.jpg`, alt: 'Project 02 facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 02/kitchen.jpg`, alt: 'Project 02 kitchen', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 02/living_room.jpg`, alt: 'Project 02 living room', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 02/living_room2.jpg`, alt: 'Project 02 living room second view', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 02/bedroom.jpg`, alt: 'Project 02 bedroom', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 02/bath.jpg`, alt: 'Project 02 bathroom', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 02/bath2.jpg`, alt: 'Project 02 bathroom second view', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 02/utility.jpg`, alt: 'Project 02 utility room', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
    ],
  },
  {
    id: 4,
    slug: 'bello-project-03',
    name: 'Bello Project 03',
    year: '2026',
    location: 'Residential Exterior',
    country: 'United States',
    type: 'Exterior Design',
    collaborators: 'Bello Construction & Development',
    photography: 'Client Supplied',
    hero: `${belloBase}/PROJECT 03/FACADE_FRONT.jpg`,
    thumbnail: `${belloBase}/PROJECT 03/FACADE_FRONT.jpg`,
    ratio: 'landscape',
    images: [
      { src: `${belloBase}/PROJECT 03/FACADE_FRONT.jpg`, alt: 'Project 03 front facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 03/FACADE_SIDE.jpg`, alt: 'Project 03 side facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
    ],
  },
  {
    id: 5,
    slug: 'bello-project-04',
    name: 'Bello Project 04',
    year: '2026',
    location: 'Residential Interior',
    country: 'United States',
    type: 'Residential Design',
    collaborators: 'Bello Construction & Development',
    photography: 'Client Supplied',
    hero: `${belloBase}/PROJECT 04/FACADE.jpg`,
    thumbnail: `${belloBase}/PROJECT 04/FACADE.jpg`,
    ratio: 'portrait',
    images: [
      { src: `${belloBase}/PROJECT 04/FACADE.jpg`, alt: 'Project 04 facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 04/FACADE2.jpg`, alt: 'Project 04 second facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 04/KITCHEN.jpg`, alt: 'Project 04 kitchen', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 04/KITCHEN2.jpg`, alt: 'Project 04 kitchen second view', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 04/LIVING.jpg`, alt: 'Project 04 living room', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 04/LIVING2.jpg`, alt: 'Project 04 living room second view', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
    ],
  },
];

export function getProject(slug: string | undefined) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
