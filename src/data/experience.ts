export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
  description: string;
}

export const experiences: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Senior Visual Designer',
    company: 'Madu Sultan',
    period: '2024 — Present',
    description: 'Leading brand identity and visual design projects for luxury clients.',
  },
  {
    id: 'exp-2',
    role: 'Brand Designer',
    company: 'Madu Sultan',
    period: '2023',
    description: 'Designed complete brand identities, packaging systems, and marketing materials for fashion and lifestyle brands.',
  },
  {
    id: 'exp-3',
    role: 'UI/UX Designer',
    company: 'Madu Sultan',
    period: '2022',
    description: 'Created user interfaces and experiences for web and mobile applications. Specialized in dashboard design and e-commerce platforms with focus on conversion optimization.',
  },
  {
    id: 'exp-4',
    role: 'Junior Graphic Designer',
    company: 'Madu Sultan',
    period: '2021',
    description: 'Developed print and digital collateral for luxury brands. Gained expertise in editorial design, wayfinding systems, and luxury brand standards.',
  },
  {
    id: 'exp-5',
    role: 'Freelance Designer',
    company: 'Self-Employed',
    period: '2020',
    description: 'Built a freelance practice serving local businesses and startups. Developed skills in client communication, project management, and diverse design disciplines.',
  },
];

export const education: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'Student of Visual Communication Design (DKV)',
    institution: 'SMKN 2 Yogyakarta',
    year: '2024 — Present',
    description: 'Specialized in brand identity and editorial design.  "Cultural Integration in Modern Brand Identity Systems".',
  },
  {
    id: 'edu-2',
    degree: 'Student',
    institution: 'SMPN 1 Pleret',
    year: '2021 — 2024',
    description: 'Specialized in graphic design and photography.',
  },
];
