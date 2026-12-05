import { Database, Radar, Sun } from 'lucide-react';

export const productImages = {
  solar: [
    'https://images.pexels.com/photos/9893731/pexels-photo-9893731.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/15663103/pexels-photo-15663103.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/3908917/pexels-photo-3908917.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ],
  machine: [
    'https://images.pexels.com/photos/17765471/pexels-photo-17765471.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/34182369/pexels-photo-34182369.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/27420255/pexels-photo-27420255.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ],
  field: [
    'https://images.pexels.com/photos/11075504/pexels-photo-11075504.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/3912469/pexels-photo-3912469.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/10269715/pexels-photo-10269715.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ],
};

export type Product = {
  name: string;
  category: string;
  tagline: string;
  description: string;
  accent: string;
  icon: typeof Sun;
  images: string[];
  capabilities: string[];
  flowSubtitle: string;
};

export const products: Product[] = [
  {
    name: 'AgriVoltaic',
    category: 'Renewable energy × agriculture',
    tagline: 'Power the farm. Cultivate the future.',
    description:
      'Smart agricultural infrastructure that integrates solar energy generation with crop cultivation, intelligent irrigation, and environmental monitoring.',
    accent: 'amber',
    icon: Sun,
    images: productImages.solar,
    capabilities: [
      'Solar-integrated cultivation',
      'Smart irrigation',
      'Environmental monitoring',
      'Energy-aware farm operations',
    ],
    flowSubtitle: 'Power + cultivate',
  },
  {
    name: 'AgriRover',
    category: 'Autonomous robotics × vision AI',
    tagline: 'Intelligence that moves with the crop.',
    description:
      'A modular autonomous agricultural rover being developed to support plant monitoring, precision field operations, automated harvesting, and real-time field data collection.',
    accent: 'emerald',
    icon: Radar,
    images: productImages.machine,
    capabilities: [
      'Vision AI for plant management',
      'Harvest-readiness detection',
      'Autonomous field navigation',
      'Field sensor collection',
    ],
    flowSubtitle: 'Observe + operate',
  },
  {
    name: 'AgriSense Intelligence',
    category: 'Cloud analytics × IoT × farm management',
    tagline: 'Every signal. One intelligent farm.',
    description:
      'A cloud-based farm data and analytics platform designed to connect agricultural sensors, rover operations, and farm monitoring within a unified digital environment.',
    accent: 'blue',
    icon: Database,
    images: productImages.field,
    capabilities: [
      'Connected farm dashboard',
      'Live sensor monitoring',
      'Rover operations management',
      'Analytics and alerts',
    ],
    flowSubtitle: 'Connect + decide',
  },
];

export function productAnchorId(name: string) {
  return `products-${name.toLowerCase().replace(/ /g, '-')}`;
}
