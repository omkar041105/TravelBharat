import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Compass, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const links = [
  { to: '/explore', label: 'Explore India' },
  { to: '/assistance', label: 'Roadside help' },
  { to: '/plan-trip', label: 'Trip planner' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);
  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => event.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="TravelBharat home">
        <span className="brand__mark"><Compass size={20} strokeWidth={1.8} aria-hidden="true" /></span>
        <span className="brand__wordmark">travel<span>bharat</span></span>
      </Link>

      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => <NavLink key={link.to} to={link.to} className={({ isActive }) => isActive ? 'desktop-nav__link is-active' : 'desktop-nav__link'}>{link.label}</NavLink>)}
        <Link className="nav-cta" to="/explore">Find your India <ArrowUpRight size={15} aria-hidden="true" /></Link>
      </nav>

      <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}>
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button className="mobile-drawer__scrim" type="button" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.nav id="mobile-navigation" className="mobile-drawer" aria-label="Mobile navigation" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.24 }}>
              <p className="eyebrow"><span className="eyebrow__line" />Go a little further</p>
              {links.map((link, index) => (
                <motion.div key={link.to} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 + index * 0.045 }}>
                  <NavLink to={link.to} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={17} aria-hidden="true" /></NavLink>
                </motion.div>
              ))}
              <span className="mobile-drawer__tagline">Discover India. Travel freely.</span>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
