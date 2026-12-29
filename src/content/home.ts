import { Blocks, Bot, ChartNoAxesCombined, ClipboardCheck, GraduationCap, Network, Sprout, Sun } from 'lucide-react';

export const homeMedia = {
  heroVideo: '/videos/V1.mp4',
  heroPoster: '/images/hero/PosterX.jpeg',
  missionImage: '/images/ecosystem/EcoSystem.png',
  ecosystemDiagram: '/images/ecosystem/AgriSense_Three_Layer_Concept.gif',
};

export const missionPrinciples = [
  {
    index: '01',
    title: 'Resource intelligence',
    detail: 'Support smarter use of energy, water, and farm inputs.',
  },
  {
    index: '02',
    title: 'Autonomous operations',
    detail: 'Reduce repetitive manual work through intelligent field robotics.',
  },
  {
    index: '03',
    title: 'Connected decisions',
    detail: 'Turn distributed field data into practical operational insights.',
  },
];

/** Shown as a 4 × 2 table. The `highlight` entry gets the bright cell. */
export const whyAgriRovr: { icon: typeof Sun; title: string; detail: string; highlight?: boolean }[] = [
  {
    icon: Sprout,
    title: 'Automation built for the farms that matter',
    detail: 'Modular solutions suited to small and medium-sized farms.',
  },
  {
    icon: Network,
    title: 'One integrated ecosystem',
    detail: 'Solar, AI, IoT, sensing and robotics in one connected system.',
  },
  {
    icon: Sun,
    title: 'Grow with the sun',
    detail: 'Crops and renewable energy from the same land.',
  },
  {
    icon: Blocks,
    title: 'Modular by design',
    detail: 'Add crops, capabilities and automation as your farm evolves.',
  },
  {
    icon: Bot,
    title: 'Robotics that work in real farms',
    detail: 'Rover and gantry systems being developed to adapt to different crops.',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Intelligence that improves with every season',
    detail: 'AgriSense uses each growing cycle to help improve farm decisions.',
  },
  {
    icon: ClipboardCheck,
    title: 'Evidence before promises',
    detail: 'Structured pilots to compare automated plots with control plots.',
  },
  {
    icon: GraduationCap,
    title: 'A new generation of agricultural careers',
    detail: 'Careers for next-generation engineers, innovators and tech entrepreneurs.',
    highlight: true,
  },
];
