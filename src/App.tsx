import { useEffect, useRef, useState } from 'react';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { JourneyPage } from '@/pages/JourneyPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { Page, VALID_PAGES } from '@/types/navigation';
import { useGloss } from '@/hooks/useGloss';
import { useScrollReveal } from '@/hooks/useScrollReveal';

function resolvePageFromHash(): Page {
  const candidate = window.location.hash.replace('#', '').split('-')[0] as Page;
  return VALID_PAGES.includes(candidate) ? candidate : 'home';
}

function App() {
  const [page, setPage] = useState<Page>(resolvePageFromHash);
  const [hash, setHash] = useState(window.location.hash);
  const shownPage = useRef<Page | null>(null);
  useScrollReveal(page);
  useGloss();

  useEffect(() => {
    const onHash = () => {
      setPage(resolvePageFromHash());
      setHash(window.location.hash);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Glide to anchors on the current page; start a newly opened page in place.
  useEffect(() => {
    const samePage = shownPage.current === page;
    shownPage.current = page;
    const behavior = samePage ? 'smooth' : 'instant';
    const target = document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView({ behavior });
    else window.scrollTo({ top: 0, behavior });
  }, [page, hash]);

  if (page === 'products') return <ProductsPage />;
  if (page === 'journey') return <JourneyPage />;
  if (page === 'contact') return <ContactPage />;
  return <HomePage />;
}

export default App;
