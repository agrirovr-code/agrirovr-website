import { useEffect, useState } from 'react';
import { ContactPage } from '@/pages/ContactPage';
import { HomePage } from '@/pages/HomePage';
import { JourneyPage } from '@/pages/JourneyPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { Page, VALID_PAGES } from '@/types/navigation';
import { useScrollReveal } from '@/hooks/useScrollReveal';

function resolvePageFromHash(): Page {
  const candidate = window.location.hash.replace('#', '').split('-')[0] as Page;
  return VALID_PAGES.includes(candidate) ? candidate : 'home';
}

function App() {
  const [page, setPage] = useState<Page>(resolvePageFromHash);
  useScrollReveal(page);

  useEffect(() => {
    const onHash = () => {
      setPage(resolvePageFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  if (page === 'products') return <ProductsPage />;
  if (page === 'journey') return <JourneyPage />;
  if (page === 'contact') return <ContactPage />;
  return <HomePage />;
}

export default App;
