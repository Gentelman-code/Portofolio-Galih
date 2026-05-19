export interface Project {
  id: string;
  title: string;
  client: string;
  year: string;
  image: string;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  count: number;
  description: string;
  projects: Project[];
}

export const categories: Category[] = [
  {
    id: 'branding',
    name: 'Branding',
    count: 5,
    description: 'Comprehensive brand identity systems including logo design, visual guidelines, and brand strategy for premium clients.',
    projects: [
      {
        id: 'branding-1',
        title: 'Lumina Luxury',
        client: 'Lumina Group',
        year: '2025',
        image: '/assets/work-branding-1.jpg',
        description: 'Complete brand identity for a luxury lifestyle group, featuring gold foil stationery and sophisticated visual system.',
      },
      {
        id: 'branding-2',
        title: 'Noir Collection',
        client: 'Noir Fashion',
        year: '2024',
        image: '/assets/work-branding-2.jpg',
        description: 'Dark luxury packaging design with gold embossing for a premium fashion house.',
      },
      {
        id: 'branding-3',
        title: 'Aurora Roasters',
        client: 'Aurora Coffee Co.',
        year: '2024',
        image: '/assets/work-packaging-1.jpg',
        description: 'Brand identity and packaging system for a specialty coffee brand with gold-accented design.',
      },
      {
        id: 'branding-4',
        title: 'Meridian Hotels',
        client: 'Meridian Hospitality',
        year: '2023',
        image: '/assets/mok up.png',
        description: 'Luxury hospitality brand identity with custom typography and gold detailing.',
      },
      {
        id: 'branding-5',
        title: 'Atelier Studios',
        client: 'Atelier Architecture',
        year: '2023',
        image: '/assets/Air Zam-Zam (1).png',
        description: 'Architectural firm branding with minimalist blue and cyan visual language.',
      },
    ],
  },
  {
    id: 'packaging',
    name: 'Packaging',
    count: 4,
    description: 'Thoughtful packaging design that merges aesthetics with functionality for memorable unboxing experiences.',
    projects: [
      {
        id: 'packaging-1',
        title: 'Aurora Coffee',
        client: 'Aurora Roasters',
        year: '2025',
        image: '/assets/work-packaging-1.jpg',
        description: 'Premium coffee packaging with matte black bags and gold typography.',
      },
      {
        id: 'packaging-2',
        title: 'Noir Gift Set',
        client: 'Noir Fashion',
        year: '2024',
        image: '/assets/work-branding-2.jpg',
        description: 'Luxury gift box packaging with gold ribbon and embossed branding.',
      },
      {
        id: 'packaging-3',
        title: 'Meridian uniform',
        client: 'Meridian Hotels',
        year: '2024',
        image: '/assets/RENCANA KAOS.png',
        description: 'amenities uniform with sleek minimalist design.',
      },
      {
        id: 'packaging-4',
        title: 'Botanical uniform',
        client: 'Botanical Co.',
        year: '2023',
        image: '/assets/rencana korsa.png',
        description: 'uniform with elegant gold accents.',
      },
    ],
  },
  {
    id: 'editorial',
    name: 'Editorial',
    count: 4,
    description: 'Magazine layouts, book designs, and editorial publications with refined typography and visual storytelling.',
    projects: [
      {
        id: 'editorial-1',
        title: 'Eclat Noir Magazine',
        client: 'Eclat Media',
        year: '2025',
        image: '/assets/work-editorial-1.jpg',
        description: 'Fashion magazine design with black pages and gold typography.',
      },
      {
        id: 'editorial-2',
        title: 'Lumina Lookbook',
        client: 'Lumina Group',
        year: '2024',
        image: '/assets/glow.jpg',
        description: 'Glow effect make focusd in one thingh.',
      },
      {
        id: 'editorial-3',
        title: 'Design Anthology',
        client: 'Self-Published',
        year: '2024',
        image: '/assets/lukisan cina.png',
        description: 'Personal design anthology showcasing creative explorations.',
      },
      {
        id: 'editorial-4',
        title: 'Meridian Guide',
        client: 'Meridian Hotels',
        year: '2023',
        image: '/assets/SUN WUKONG.png',
        description: 'Monkey king with the journey.',
      },
    ],
  },
  {
    id: 'digital',
    name: 'Digital',
    count: 5,
    description: 'digital experiences crafted with precision and user-centric thinking.',
    projects: [
      {
        id: 'digital-1',
        title: 'Analytics Dashboard',
        client: 'TechVenture',
        year: '2025',
        image: '/assets/work-digital-1.jpg',
        description: 'Premium analytics dashboard with gold-accented data visualizations.',
      },
      {
        id: 'digital-2',
        title: 'Lumina E-Commerce',
        client: 'Lumina Group',
        year: '2024',
        image: '/assets/ujian ps 2.jpg',
        description: 'Mixing 2 object to one frame.',
      },
      {
        id: 'digital-3',
        title: 'Meridian Booking App',
        client: 'Meridian Hotels',
        year: '2024',
        image: '/assets/MOUTH.png',
        description: 'Backpack with mouth can make look agresif.',
      },
      {
        id: 'digital-4',
        title: 'Portfolio Website',
        client: 'Atelier Studios',
        year: '2023',
        image: '/assets/clipingmask.jpg',
        description: 'A fokus character from anime series.',
      },
      {
        id: 'digital-5',
        title: 'Coffee Ordering App',
        client: 'Aurora Roasters',
        year: '2023',
        image: '/assets/cliping mask.jpg',
        description: 'A cat throught wood.',
      },
    ],
  },
  {
    id: 'photograph',
    name: 'Photograph',
    count: 4,
    description: 'Hand-crafted photographic and visual art ranging from botanical studies to conceptual visual pieces.',
    projects: [
      {
        id: 'photograph-1',
        title: 'Botanical Studies',
        client: 'Self-Published',
        year: '2025',
        image: '/assets/foto1.jpg',
        description: 'Intricate gold line art from sun.',
      },

      {
        id: 'photograph-2',
        title: 'Floral Patterns',
        client: 'Botanical Co.',
        year: '2024',
        image: '/assets/foto2.jpg',
        description: 'The corridor that connects like a portal.',
      },
      {
        id: 'photograph-3',
        title: 'Concept Art',
        client: 'Meridian Hotels',
        year: '2024',
        image: '/assets/foto3.jpg',
        description: 'torii gates in Japan that connect the outside world with the spiritual world.',
      },
      {
        id: 'photograph-4',
        title: 'Ink Studies',
        client: 'Self-Published',
        year: '2023',
        image: '/assets/foto4.jpg',
        description: 'Experimental photograph in the indonesia.',
      },
    ],
  },
  {
    id: 'poster',
    name: 'Poster',
    count: 4,
    description: 'Experimental poster design, custom typefaces, and lettering art exploring the expressive potential of letterforms.',
    projects: [
      {
        id: 'poster-1',
        title: 'LUXE Poster',
        client: 'Self-Published',
        year: '2025',
        image: '/assets/work-typography-1.jpg',
        description: '3D gold typography poster exploring dimensional letterforms.',
      },
      {
        id: 'poster-2',
        title: 'Custom Typeface Poster',
        client: 'Lumina Group',
        year: '2024',
        image: '/assets/james.jpg',
        description: 'Poster from james bond with custom .',
      },
      {
        id: 'poster-3',
        title: 'Lettering Poster Collection',
        client: 'Self-Published',
        year: '2024',
        image: '/assets/buku.jpg',
        description: 'Exploring expressive typography.',
      },
      {
        id: 'poster-4',
        title: 'Experimental Posters',
        client: 'Gallery Exhibition',
        year: '2023',
        image: '/assets/broser madu.png',
        description: 'Series of experimental typography posters for gallery show.',
      },
    ],
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categories.find(c => c.id === id);
}

export function getProjectById(catId: string, projectId: string): Project | undefined {
  return categories.find(c => c.id === catId)?.projects.find(p => p.id === projectId);
}
