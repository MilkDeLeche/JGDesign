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
    slug: 'paez-modelo-home',
    name: 'Paez Modelo Home',
    year: '2026',
    location: 'Concept Residence',
    country: 'United States',
    type: 'Residential Design',
    collaborators: 'JG Designs',
    photography: 'Render',
    hero: `${heroBase}/PAEZ MODELO HOME.jpg`,
    thumbnail: `${heroBase}/PAEZ MODELO HOME.jpg`,
    ratio: 'portrait',
    images: [
      { src: `${heroBase}/PAEZ MODELO HOME.jpg`, alt: 'Paez Modelo Home exterior render', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
    ],
  },
  /*
  {
    id: 2,
    slug: 'cienega',
    name: 'Cienega',
    year: '2026',
    location: 'Residential Interior',
    country: 'United States',
    type: 'Interior Design',
    collaborators: 'Bello Construction & Development',
    photography: 'Client Supplied',
    hero: `${belloBase}/PROJECT 01_CIENEGA/facade.jpg`,
    thumbnail: `${belloBase}/PROJECT 01_CIENEGA/facade.jpg`,
    ratio: 'landscape',
    images: [
      { src: `${belloBase}/PROJECT 01_CIENEGA/facade.jpg`, alt: 'Cienega facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 01_CIENEGA/kitchen.jpg`, alt: 'Cienega kitchen', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01_CIENEGA/kitchen_2.jpg`, alt: 'Cienega kitchen view two', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01_CIENEGA/kitchen_3.jpg`, alt: 'Cienega kitchen view three', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 01_CIENEGA/dining.jpg`, alt: 'Cienega dining room', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01_CIENEGA/living_room.jpg`, alt: 'Cienega living room', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01_CIENEGA/master_bathroom.jpg`, alt: 'Cienega master bathroom', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 01_CIENEGA/master_bath_2.jpg`, alt: 'Cienega master bath detail', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01_CIENEGA/master_closet.jpg`, alt: 'Cienega master closet', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01_CIENEGA/bathroom.jpg`, alt: 'Cienega bathroom', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 01_CIENEGA/utility.jpg`, alt: 'Cienega utility room', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
    ],
  },
  {
    id: 3,
    slug: 'bello-project-02',
    name: 'Project 02',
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
  */
  {
    id: 4,
    slug: 'gracia',
    name: 'Gracia',
    year: '2026',
    location: 'Residential Interior',
    country: 'United States',
    type: 'Residential Design',
    collaborators: 'Bello Construction & Development',
    photography: 'Client Supplied',
    hero: `${belloBase}/PROJECT 03_GRACIA/FACADEMAIN.jpeg`,
    thumbnail: `${belloBase}/PROJECT 03_GRACIA/FACADEMAIN.jpeg`,
    ratio: 'landscape',
    images: [
      { src: `${belloBase}/PROJECT 03_GRACIA/FACADEMAIN.jpeg`, alt: 'Gracia main facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/FACADE_FRONT.jpg`, alt: 'Gracia front facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/FACADE_SIDE.jpg`, alt: 'Gracia side facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/BACK FACADE.jpeg`, alt: 'Gracia rear facade', span: 'lg:col-span-12', aspect: 'aspect-[4/3]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/ROOF.jpeg`, alt: 'Gracia roof view', span: 'lg:col-span-12', aspect: 'aspect-[4/3]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/KITCHEN.jpeg`, alt: 'Gracia kitchen', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/KITCHEN2.jpeg`, alt: 'Gracia kitchen second view', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/DINING.jpeg`, alt: 'Gracia dining room', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/LIVING.jpeg`, alt: 'Gracia living room', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/LIVING2.jpeg`, alt: 'Gracia living room second view', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/LIVING3.jpeg`, alt: 'Gracia living room third view', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/MASTERBED.jpeg`, alt: 'Gracia primary bedroom', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/MASTERBATH.jpeg`, alt: 'Gracia primary bathroom', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/MASTERBATH2.jpeg`, alt: 'Gracia primary bathroom second view', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 03_GRACIA/MASTERBATH3.jpeg`, alt: 'Gracia primary bathroom third view', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
    ],
  },
  {
    id: 5,
    slug: 'garza',
    name: 'Garza',
    year: '2026',
    location: 'Residential Interior',
    country: 'United States',
    type: 'Residential Design',
    collaborators: 'Bello Construction & Development',
    photography: 'Client Supplied',
    hero: `${belloBase}/PROJECT 04_GARZA/FACADE.jpg`,
    thumbnail: `${belloBase}/PROJECT 04_GARZA/FACADE.jpg`,
    ratio: 'portrait',
    images: [
      { src: `${belloBase}/PROJECT 04_GARZA/FACADE.jpg`, alt: 'Garza facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 04_GARZA/FACADE2.jpg`, alt: 'Garza second facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 04_GARZA/FACADE2.jpeg`, alt: 'Garza facade detail', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 04_GARZA/FACADE3.jpeg`, alt: 'Garza third facade', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 04_GARZA/KITCHEN.jpeg`, alt: 'Garza kitchen', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 04_GARZA/KITCHEN2.jpeg`, alt: 'Garza kitchen second view', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 04_GARZA/LIVING.jpeg`, alt: 'Garza living room', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
      { src: `${belloBase}/PROJECT 04_GARZA/LIVING2.jpeg`, alt: 'Garza living room second view', span: 'lg:col-span-6', aspect: 'aspect-[4/5]' },
    ],
  },
  {
    id: 6,
    slug: 'los-lagos',
    name: 'Los Lagos',
    year: '2026',
    location: 'Residential Interior',
    country: 'United States',
    type: 'Residential Design',
    collaborators: 'Bello Construction & Development',
    photography: 'Client Supplied',
    hero: `${belloBase}/PROJECT 05_LOS_LAGOS/FACADE.jpeg`,
    thumbnail: `${belloBase}/PROJECT 05_LOS_LAGOS/FACADE.jpeg`,
    ratio: 'landscape',
    images: [
      { src: `${belloBase}/PROJECT 05_LOS_LAGOS/FACADE.jpeg`, alt: 'Los Lagos facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 05_LOS_LAGOS/FACADE02.jpeg`, alt: 'Los Lagos second facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 05_LOS_LAGOS/KITCHEN.jpeg`, alt: 'Los Lagos kitchen', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 05_LOS_LAGOS/KITCHEN02.jpeg`, alt: 'Los Lagos kitchen second view', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 05_LOS_LAGOS/KITCHEN03.jpeg`, alt: 'Los Lagos kitchen third view', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 05_LOS_LAGOS/LIVING.jpeg`, alt: 'Los Lagos living room', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 05_LOS_LAGOS/LIVING2.jpeg`, alt: 'Los Lagos living room second view', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 05_LOS_LAGOS/MASTERBED.jpeg`, alt: 'Los Lagos primary bedroom', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 05_LOS_LAGOS/MASTERBATH.jpeg`, alt: 'Los Lagos primary bathroom', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 05_LOS_LAGOS/UTILITY.jpeg`, alt: 'Los Lagos utility room', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
    ],
  },
  {
    id: 7,
    slug: 'rosales',
    name: 'Rosales',
    year: '2026',
    location: 'Residential Interior',
    country: 'United States',
    type: 'Residential Design',
    collaborators: 'Bello Construction & Development',
    photography: 'Client Supplied',
    hero: `${belloBase}/PROJECT 06_ROSALES/FACADE.jpeg`,
    thumbnail: `${belloBase}/PROJECT 06_ROSALES/FACADE.jpeg`,
    ratio: 'landscape',
    images: [
      { src: `${belloBase}/PROJECT 06_ROSALES/FACADE.jpeg`, alt: 'Rosales facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 06_ROSALES/KITCHEN.jpeg`, alt: 'Rosales kitchen', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 06_ROSALES/KITCHEN2.jpeg`, alt: 'Rosales kitchen second view', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 06_ROSALES/LIVING.jpeg`, alt: 'Rosales living room', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 06_ROSALES/MASTERBED.jpeg`, alt: 'Rosales primary bedroom', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 06_ROSALES/MASTERBATH.jpeg`, alt: 'Rosales primary bathroom', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
    ],
  },
  {
    id: 8,
    slug: 'project-07',
    name: 'Project 07',
    year: '2026',
    location: 'Residential Interior',
    country: 'United States',
    type: 'Residential Design',
    collaborators: 'Bello Construction & Development',
    photography: 'Client Supplied',
    hero: `${belloBase}/PROJECT 07/FACADE.jpeg`,
    thumbnail: `${belloBase}/PROJECT 07/FACADE.jpeg`,
    ratio: 'landscape',
    images: [
      { src: `${belloBase}/PROJECT 07/FACADE.jpeg`, alt: 'Project 07 facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 07/FACADE2.jpeg`, alt: 'Project 07 second facade', span: 'lg:col-span-12', aspect: 'aspect-[16/9]' },
      { src: `${belloBase}/PROJECT 07/KITCHEN.jpeg`, alt: 'Project 07 kitchen', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 07/LIVING.jpeg`, alt: 'Project 07 living room', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 07/MASTERBED.jpeg`, alt: 'Project 07 primary bedroom', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
      { src: `${belloBase}/PROJECT 07/POOL.jpeg`, alt: 'Project 07 pool', span: 'lg:col-span-6', aspect: 'aspect-[3/2]' },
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
