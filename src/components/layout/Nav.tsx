import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { SocialLinks } from '@/components/layout/SocialLinks';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { navLinks } from '@/content/site';
import { useTheme } from '@/hooks/useTheme';
import type { Page } from '@/types/navigation';

export function Nav({ page }: { page: Page }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`nav ${page !== 'home' || scrolled ? 'nav-solid' : ''}`}>
      <div className="container nav-inner">
        <Logo />
        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {navLinks.map((link) => (
            <a
              key={link.page}
              className={page === link.page ? 'active' : ''}
              href={`#${link.page}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="menu-social">
            <SocialLinks />
          </div>
        </nav>
        <div className="header-actions">
          <SocialLinks />
          <ThemeToggle theme={theme} toggle={toggle} />
          <button
            className="menu-button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
