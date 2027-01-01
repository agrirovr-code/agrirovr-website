import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { XLogo } from '@/components/ui/XLogo';
import type { Page } from '@/types/navigation';

export const navLinks: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Solutions', page: 'products' },
  { label: 'Our Journey', page: 'journey' },
  { label: 'Contact', page: 'contact' },
];

export const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/agri-rovr-17107145a/',
    icon: Linkedin,
    className: 'linkedin',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@AgriRovrMedia',
    icon: Youtube,
    className: 'youtube',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/agrirovr/',
    icon: Instagram,
    className: 'instagram',
  },
  { label: 'X', href: 'https://x.com/AgriRovr', icon: XLogo, className: 'x-social' },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/61598390789536/',
    icon: Facebook,
    className: 'facebook',
  },
];

export const footerContent = {
  description:
    'Intelligent agriculture through renewable energy, autonomous robotics, and connected farm data.',
  copyright: '© 2026 AgriRovr. All rights reserved.',
  systemTag: 'SYSTEM / AGRI-01',
};
