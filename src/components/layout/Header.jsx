import { useState, useEffect, useRef, useId } from 'react';
import { Link, NavLink }                       from 'react-router-dom';
import { useLang }                              from '../../hooks/useLang';
import { mainNav }                              from '../../data/navigation';

export default function Header() {
  const { lang, toggleLang, tx } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled,   setScrolled  ] = useState(false);
  const hamburgerRef = useRef(null);
  const panelRef     = useRef(null);
  const mobileNavId  = useId();

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close panel on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Trap focus inside mobile panel and close on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const panel = panelRef.current;
    if (!panel) return;

    const focusable = panel.querySelectorAll(
      'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    const onKey = (e) => {
      if (e.key === 'Escape') { closeMobile(); hamburgerRef.current?.focus(); return; }
      if (e.key !== 'Tab') return;
      if (e.shiftKey ? document.activeElement === first : document.activeElement === last) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener('keydown', onKey);
    first?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  // Lock body scroll while panel open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  function closeMobile() { setMobileOpen(false); }
  function openMobile()  { setMobileOpen(true);  }

  const navCls = [
    'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
    scrolled
      ? 'bg-white/97 shadow-[0_2px_32px_rgba(41,171,226,0.14)]'
      : 'bg-white/92 shadow-[0_1px_24px_rgba(41,171,226,0.09)]',
  ].join(' ');

  return (
    <>
      <header
        className={navCls}
        style={{ backdropFilter: 'blur(20px) saturate(1.4)', borderBottom: '1px solid rgba(41,171,226,0.16)' }}
        role="banner"
      >
        <div className="flex items-center justify-between px-6 md:px-12 lg:px-16 h-16">

          {/* ── Logo ─────────────────────────────────────────────── */}
          <Link to="/" aria-label="HealthCare Volunteer — Home" className="flex items-center gap-2.5 flex-shrink-0">
            <img
              src="/HCV_Logo.png"
              alt="HealthCare Volunteer logo"
              className="h-11 w-auto object-contain"
              onError={e => { e.target.style.display = 'none'; }}
            />
          </Link>

          {/* ── Desktop nav ───────────────────────────────────────── */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5">
            {mainNav.map(item => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                className={({ isActive }) =>
                  [
                    'px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'text-navy bg-mint-dim'
                      : 'text-brand-muted hover:text-navy hover:bg-mint-dim',
                  ].join(' ')
                }
              >
                {tx.nav[item.key] || item.label}
              </NavLink>
            ))}
          </nav>

          {/* ── Right actions ─────────────────────────────────────── */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Language toggle */}
            <button
              onClick={toggleLang}
              aria-label={`Switch to ${lang === 'en' ? 'Spanish' : 'English'}`}
              className="text-xs font-bold text-brand-muted hover:text-navy px-2.5 py-1.5
                         rounded-full border border-transparent hover:border-border-1
                         transition-all duration-200 uppercase tracking-widest"
            >
              {lang === 'en' ? 'ES' : 'EN'}
            </button>

            <Link
              to="/login"
              className="text-sm font-medium text-brand-muted hover:text-navy px-3.5 py-1.5
                         rounded-full hover:bg-mint-dim transition-all duration-200"
            >
              {tx.nav.signIn}
            </Link>

            <Link to="/volunteer" className="btn-primary text-xs px-5 py-2">
              {tx.nav.joinFree}
            </Link>

            <Link
              to="/donate"
              className="text-xs font-bold px-5 py-2 rounded-full transition-all duration-200"
              style={{ background: 'rgba(212,130,10,0.10)', color: '#D4820A' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#D4820A'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'rgba(212,130,10,0.10)'; e.currentTarget.style.color = '#D4820A'; }}
            >
              {tx.nav.donate}
            </Link>
          </div>

          {/* ── Hamburger ─────────────────────────────────────────── */}
          <button
            ref={hamburgerRef}
            onClick={() => mobileOpen ? closeMobile() : openMobile()}
            aria-label={mobileOpen ? tx.nav.close : tx.nav.menu}
            aria-expanded={mobileOpen}
            aria-controls={mobileNavId}
            className="lg:hidden p-2 rounded-lg text-navy hover:bg-mint-dim transition-colors duration-200"
          >
            <span aria-hidden="true" className="w-5 h-4 flex flex-col justify-between">
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${mobileOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block h-0.5 bg-current rounded-full transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </span>
          </button>
        </div>
      </header>

      {/* ── Mobile overlay ────────────────────────────────────────── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-navy/30 backdrop-blur-sm lg:hidden"
          aria-hidden="true"
          onClick={closeMobile}
        />
      )}

      {/* ── Mobile panel ─────────────────────────────────────────── */}
      <nav
        id={mobileNavId}
        ref={panelRef}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={[
          'fixed top-16 right-0 bottom-0 z-50 w-80 bg-white shadow-2xl lg:hidden',
          'transform transition-transform duration-300 overflow-y-auto',
          mobileOpen ? 'translate-x-0' : 'translate-x-full',
        ].join(' ')}
        style={{ borderLeft: '1px solid rgba(41,171,226,0.16)' }}
      >
        <div className="p-6 flex flex-col gap-1">
          {mainNav.map(item => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === '/'}
              onClick={closeMobile}
              className={({ isActive }) =>
                [
                  'block px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200',
                  isActive
                    ? 'bg-mint text-white'
                    : 'text-brand-muted hover:text-navy hover:bg-mint-dim',
                ].join(' ')
              }
            >
              {tx.nav[item.key] || item.label}
            </NavLink>
          ))}

          <div className="mt-5 pt-5 flex flex-col gap-2.5" style={{ borderTop: '1px solid rgba(41,171,226,0.16)' }}>
            <Link to="/volunteer" onClick={closeMobile} className="btn-primary justify-center">
              {tx.nav.joinFree}
            </Link>
            <Link
              to="/donate"
              onClick={closeMobile}
              className="inline-flex justify-center px-6 py-3 rounded-full text-sm font-bold transition-all duration-200"
              style={{ background: 'rgba(212,130,10,0.10)', color: '#D4820A' }}
            >
              {tx.nav.donate}
            </Link>
            <Link
              to="/login"
              onClick={closeMobile}
              className="inline-flex justify-center px-6 py-3 rounded-full text-sm font-medium
                         text-brand-muted hover:text-navy hover:bg-mint-dim transition-all duration-200"
            >
              {tx.nav.signIn}
            </Link>
            <button
              onClick={() => { toggleLang(); closeMobile(); }}
              className="text-xs font-semibold text-brand-muted uppercase tracking-widest py-2"
              aria-label={`Switch to ${lang === 'en' ? 'Spanish' : 'English'}`}
            >
              {lang === 'en' ? '🌐 Switch to Español' : '🌐 Switch to English'}
            </button>
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-16" aria-hidden="true" />
    </>
  );
}
