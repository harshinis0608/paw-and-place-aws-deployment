import { useEffect, useState } from 'react';
import SiteLayout from './components/SiteLayout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';

function Page() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const update = () => {
      setPath(window.location.pathname);
    };

    window.addEventListener('popstate', update);
    window.addEventListener('locationchange', update);

    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener('locationchange', update);
    };
  }, []);

  if (path === '/about') return <About />;
  if (path === '/services') return <Services />;
  if (path === '/contact') return <Contact />;

  return <Home />;
}

export default function App() { return <SiteLayout><Page /></SiteLayout>; }
