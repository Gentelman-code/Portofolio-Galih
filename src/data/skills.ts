export interface SkillItem {
  name: string;
  level: number;
}

export interface SkillCategory {
  title: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Design',
    items: [
      { name: 'Brand Identity', level: 95 },
      { name: 'UI/UX Design', level: 90 },
      { name: 'Typography', level: 88 },
      { name: 'Photograph', level: 85 },

      { name: 'Motion Design', level: 78 },
      { name: 'Packaging Design', level: 82 },
    ],
  },
  {
    title: 'Software',
    items: [
      { name: 'Adobe Illustrator', level: 98 },
      { name: 'Adobe Photoshop', level: 95 },
      { name: 'Figma', level: 92 },
      { name: 'Adobe After Effects', level: 80 },
      { name: 'Blender 3D', level: 70 },
    ],
  },
  {
    title: 'Development',
    items: [
      { name: 'HTML/CSS', level: 90 },
      { name: 'JavaScript', level: 75 },
    ],
  },
];

export const tools: string[] = [
  'Adobe Illustrator',
  'Adobe Photoshop',
  'Figma',
  'Adobe InDesign',
  'Adobe After Effects',
  'Blender 3D',
  'Adobe Premiere Pro',
  'Sketch',
  'Framer',
  'VS Code',
  'Git',
  'Notion',
  'Slack',
  'Miro',
];
