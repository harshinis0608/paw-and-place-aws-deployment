import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, PawPrint, X } from 'lucide-react';
import Link from './Link';
import AskUsWidget from './AskUsWidget';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'Our story' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' }
];

export default function SiteLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location, setLocation] = useState(window.location.pathname);

  useEffect(() => {
    const onPop = () => setLocation(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const go = (event, href) => {
    if (href.startsWith('/')) {
      event.preventDefault();
      window.history.pushState({}, '', href);
      window.dispatchEvent(new Event('locationchange'));
      setLocation(href);
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="site-shell">
      <div className="announcement-bar">
        <span className="announcement-dot" aria-hidden="true" />
        A little more play, a lot more peace of mind.
        <Link href="/services" onClick={(e) => go(e, '/services')} className="announcement-link">Meet your pup’s new happy place <ArrowUpRight size={13} /></Link>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="brand" aria-label="Paw & Place Pet Club home" onClick={(e) => go(e, '/') }>
            <span className="brand-mark"><PawPrint size={22} strokeWidth={1.8} /></span>
            <span className="brand-type"><span>Paw <i>&amp;</i> Place</span><small>PET CLUB</small></span>
          </Link>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            {navItems.map(item => (
              <Link key={item.href} href={item.href} className={`nav-link${location === item.href ? ' is-active' : ''}`} aria-current={location === item.href ? 'page' : undefined} onClick={(e) => go(e, item.href)}>{item.label}</Link>
            ))}
            <Link href="/contact" className="button button-small header-cta" onClick={(e) => go(e, '/contact')}>Plan a visit <ArrowUpRight size={15} /></Link>
          </nav>
        </div>
      </header>
      <main className="site-main">{children}</main>
      <footer className="site-footer">
        <div className="footer-top section-shell">
          <div className="footer-brand-block">
            <Link href="/" className="brand brand-footer" onClick={(e) => go(e, '/') } aria-label="Paw & Place Pet Club home">
              <span className="brand-mark"><PawPrint size={22} strokeWidth={1.8} /></span>
              <span className="brand-type"><span>Paw <i>&amp;</i> Place</span><small>PET CLUB</small></span>
            </Link>
            <p>Where every pup gets to feel their best.</p>
          </div>
          <div className="footer-nav-group">
            <span className="footer-label">Take a look</span>
            <Link href="/about" onClick={(e) => go(e, '/about')}>Our story</Link>
            <Link href="/services" onClick={(e) => go(e, '/services')}>Care &amp; services</Link>
            <Link href="/contact" onClick={(e) => go(e, '/contact')}>Get in touch</Link>
          </div>
          <div className="footer-cta-block">
            <span className="footer-label">Their best day starts here</span>
            <p>Tell us about your pup and we’ll help find their perfect fit.</p>
            <Link href="/contact" onClick={(e) => go(e, '/contact')} className="button button-light">Say hello <ArrowUpRight size={16} /></Link>
          </div>
        </div>
        <div className="footer-bottom section-shell">
          <span>© {new Date().getFullYear()} Paw &amp; Place Pet Club</span>
          <span>Made for wagging tails and softer landings.</span>
        </div>
      </footer>
      <AskUsWidget />
    </div>
  );
}
