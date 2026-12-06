import { Database, Radar, Sun } from 'lucide-react';

/**
 * Product gallery images are discovered dynamically from
 * `public/images/products/<folder>` at build time. Drop new images into
 * agrivoltaic/, rover/ or agrisense/ and they join the carousel
 * automatically on the next build — no code changes needed.
 *
 * Files are sorted case-insensitively by filename so the order is stable.
 */
const modules = import.meta.glob<string>(
  '/public/images/products/{agrivoltaic,rover,agrisense}/*.{png,jpg,jpeg,PNG,JPG,JPEG,webp,WEBP}',
  { eager: true, query: '?url', import: 'default' }
);

const entriesByFolder: Record<string, { path: string; url: string }[]> = {};
for (const [path, url] of Object.entries(modules)) {
  const match = path.match(/images\/products\/([^/]+)\//);
  if (!match) continue;
  (entriesByFolder[match[1]] ??= []).push({ path, url });
}
const byFolder: Record<string, string[]> = {};
for (const folder of Object.keys(entriesByFolder)) {
  byFolder[folder] = entriesByFolder[folder]
    .sort((a, b) => a.path.localeCompare(b.path, undefined, { sensitivity: 'base', numeric: true }))
    .map((entry) => entry.url);
}

export const productImages = {
  solar: byFolder.agrivoltaic ?? [],
  machine: byFolder.rover ?? [],
  field: byFolder.agrisense ?? [],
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
