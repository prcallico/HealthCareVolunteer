import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { mainNav } from '../data/navigation';

export default function Header({ lang, setLang }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const location    = useLocation();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change (ref avoids set-state-in-effect lint warning)
  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      prevPathRef.current = location.pathname;
      setMobileOpen(false);
    }
  }, [location.pathname]);

  const navBg = scrolled
    ? 'bg-white/97 shadow-[0_2px_32px_rgba(41,171,226,0.14)]'
    : 'bg-white/92 shadow-[0_1px_24px_rgba(41,171,226,0.09)]';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
        style={{ backdropFilter: 'blur(20px) saturate(1.4)', borderBottom: '1px solid rgba(41,171,226,0.16)' }}
      >
        <div className="flex items-center justify-between px-8 md:px-16 lg:px-20 h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
            <img
              src="/HCV_Logo.png"
              alt="HealthCare Volunteer"
              className="h-11 w-auto object-contain"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
            <span className="hidden sm:block font-display text-lg font-normal tracking-tight text-navy leading-tight">
              HealthCare<br/>
              <em className="not-italic text-mint font-semibold">Volunteer</em>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
            {mainNav.slice(0, 7).map(item => (
              <NavLink
                key={item.href}
                to={item.href}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Language toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              className="text-xs font-semibold text-brand-muted hover:text-navy px-2.5 py-1.5
                         rounded-full border border-transparent hover:border-border-1
                         transition-all duration-200 uppercase tracking-widest"
            >
              {lang === 'en' ? 'ES' : 'EN'}
            </button>

            <Link
              to="/login"
              className="text-sm font-medium text-brand-muted hover:text-navy
                         px-3.5 py-1.5 rounded-full hover:bg-mint-dim transition-all duration-200"
            >
              Sign In
            </Link>

            <Link to="/volunteer" className="btn-primary text-xs px-5 py-2">
              Join Free
            </Link>

            <Link
              to="/donate"
              className="text-xs font-bold px-5 py-2 rounded-full transition-all duration-200"
              style={{ background: 'rgba(212,130,10,0.10)', color: '#D4820A' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#D4820A'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(212,130,10,0.10)'; e.currentTarget.style.color = '#D4820A'; }}
            >
              Donate
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-navy hover:bg-mint-dim transition-colors duration-200"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy/30 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile panel */}
      <div className={`fixed top-16 right-0 bottom-0 z-50 w-80 bg-white shadow-2xl lg:hidden
                        transform transition-transform duration-300 overflow-y-auto
                        ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
           style={{ borderLeft: '1px solid rgba(41,171,226,0.16)' }}>
        <nav className="p-6 flex flex-col gap-1">
          {mainNav.map(item => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200
                 ${isActive
                   ? 'bg-mint text-white'
                   : 'text-brand-muted hover:text-navy hover:bg-mint-dim'}`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="mt-4 pt-4 flex flex-col gap-2" style={{ borderTop: '1px solid rgba(41,171,226,0.16)' }}>
            <Link to="/volunteer" className="btn-primary justify-center">Join Free</Link>
            <Link to="/donate"
              className="inline-flex justify-center px-6 py-3 rounded-full text-sm font-bold transition-all duration-200"
              style={{ background: 'rgba(212,130,10,0.10)', color: '#D4820A' }}
            >
              Donate
            </Link>
            <Link to="/login"
              className="inline-flex justify-center px-6 py-3 rounded-full text-sm font-medium text-brand-muted
                         hover:text-navy hover:bg-mint-dim transition-all duration-200"
            >
              Sign In
            </Link>
            <button
              onClick={() => setLang(lang === 'en' ? 'es' : 'en')}
              className="text-xs font-semibold text-brand-muted uppercase tracking-widest py-2"
            >
              Switch to {lang === 'en' ? 'Español' : 'English'}
            </button>
          </div>
        </nav>
      </div>

      {/* Spacer */}
      <div className="h-16" />
    </>
  );
}
