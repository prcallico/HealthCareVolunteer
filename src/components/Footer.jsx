import { Link } from 'react-router-dom';
import { footerNav } from '../data/navigation';

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-4"
          style={{ letterSpacing: '0.14em' }}>
        {title}
      </h4>
      <ul className="space-y-2.5">
        {links.map(link => (
          <li key={link.href}>
            {link.href.startsWith('http') ? (
              <a href={link.href} target="_blank" rel="noopener noreferrer"
                 className="text-sm text-brand-muted hover:text-mint transition-colors duration-200">
                {link.label}
              </a>
            ) : (
              <Link to={link.href}
                    className="text-sm text-brand-muted hover:text-mint transition-colors duration-200">
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Main footer */}
      <div className="max-w-screen-xl mx-auto px-8 md:px-16 lg:px-20 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <img
                src="/HCV_Logo.png"
                alt="HealthCare Volunteer"
                className="h-12 w-auto object-contain brightness-0 invert"
                onError={e => { e.target.style.display = 'none'; }}
              />
              <span className="font-display text-lg font-normal tracking-tight text-white leading-tight">
                HealthCare<br/>
                <span className="text-mint font-semibold">Volunteer</span>
              </span>
            </Link>
            <p className="text-sm text-white/55 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
              The world's pro bono healthcare network — connecting volunteers, donors, and organizations
              to underserved communities since 2005.
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {[
                { label: 'Facebook',  href: '#', icon: 'f' },
                { label: 'Twitter/X', href: '#', icon: '𝕏' },
                { label: 'Instagram', href: '#', icon: '◎' },
                { label: 'LinkedIn',  href: '#', icon: 'in' },
              ].map(s => (
                <a key={s.label} href={s.href} aria-label={s.label}
                   className="w-8 h-8 rounded-full flex items-center justify-center
                              text-xs font-bold text-white/60 hover:text-white
                              border border-white/15 hover:border-mint
                              transition-all duration-200">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map(col => (
            <div key={col.title} className="opacity-80">
              <FooterColumn title={col.title} links={col.links} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-8 md:px-16 lg:px-20 py-5
                        flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © 2005–2026 HealthCare Volunteer. All Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-mint"
                  style={{ background: 'rgba(41,171,226,0.12)', border: '1px solid rgba(41,171,226,0.25)', fontSize: '0.65rem' }}>
              501(c)(3) Nonprofit
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
