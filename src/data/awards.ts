export interface Award {
  id: string;
  year: string;
  title: string;
  organization: string;
  category: string;
}

export const awards: Award[] = [
  {
    id: 'award-1',
    year: '2025',
    title: 'Gold Award — Brand Identity',
    organization: 'Indonesia Design Award',
    category: 'Branding',
  },
  {
    id: 'award-2',
    year: '2025',
    title: 'Excellence in Packaging Design',
    organization: 'Asia Design Festival',
    category: 'Packaging',
  },
  {
    id: 'award-3',
    year: '2024',
    title: 'Best Editorial Design',
    organization: 'Graphic Design Indonesia',
    category: 'Editorial',
  },
  {
    id: 'award-4',
    year: '2024',
    title: 'Silver Award — Typography',
    organization: 'Type Directors Club SEA',
    category: 'Typography',
  },
  {
    id: 'award-5',
    year: '2023',
    title: 'Best UI/UX Design',
    organization: 'Indonesia Design Award',
    category: 'Digital',
  },
  {
    id: 'award-6',
    year: '2023',
    title: 'Merit Award — Illustration',
    organization: 'Communication Arts',
    category: 'Illustration',
  },
  {
    id: 'award-7',
    year: '2022',
    title: 'Rising Star Designer',
    organization: 'Yogyakarta Creative Council',
    category: 'General',
  },
  {
    id: 'award-8',
    year: '2022',
    title: 'Best Student Portfolio',
    organization: 'Institut Seni Indonesia',
    category: 'Academic',
  },
];

export const awardStats = [
  { label: 'Awards Won', value: 24 },
  { label: 'Design Awards', value: 18 },
  { label: 'Publications', value: 7 },
  { label: 'Exhibitions', value: 5 },
];
