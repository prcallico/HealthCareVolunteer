import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { useLang } from '../../hooks/useLang';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const mainRef      = useRef(null);
  const { tx }       = useLang();

  // Scroll to top on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      {/* ── Skip to main content (keyboard / screen-reader accessibility) ── */}
      <a
        href="#main-content"
        className={[
          'fixed top-4 left-4 z-[9999] px-4 py-2.5 rounded-xl',
          'bg-mint text-white font-bold text-sm shadow-mint-btn',
          // Visually hidden until focused
          'translate-y-[-200%] focus:translate-y-0',
          'transition-transform duration-200 outline-none',
        ].join(' ')}
      >
        {tx.nav.skipToMain}
      </a>

      <Header />

      {/* tabIndex={-1} lets JS focus the main element after skip-link click */}
      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 outline-none"
      >
        {children}
      </main>

      <Footer />
    </>
  );
}
