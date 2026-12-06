import { Facebook, Instagram, Linkedin, X, Youtube } from 'lucide-react';
import type { Page } from '@/types/navigation';

export const brandAssets = {
  logo: '/images/brand/LogoF1.png',
  pointer: '/images/brand/Pointer.png',
};

export const navLinks: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Solutions', page: 'products' },
  { label: 'Our Journey', page: 'journey' },
  { label: 'Contact', page: 'contact' },
];

export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: Linkedin, className: 'linkedin' },
  { label: 'YouTube', href: 'https://www.youtube.com', icon: Youtube, className: 'youtube' },
  { label: 'Instagram', href: 'https://www.instagram.com', icon: Instagram, className: 'instagram' },
  { label: 'X', href: 'https://x.com', icon: X, className: 'x-social' },
  { label: 'Facebook', href: 'https://www.facebook.com', icon: Facebook, className: 'facebook' },
];

export const footerContent = {
  description:
    'Intelligent agriculture through renewable energy, autonomous robotics, and connected farm data.',
  copyright: '© 2026 AgriRovr. All rights reserved.',
  systemTag: 'SYSTEM / AGRI-01',
};
