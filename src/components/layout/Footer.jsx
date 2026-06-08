import { Link }     from 'react-router-dom';
import { useLang }  from '../../hooks/useLang';
import { footerNav } from '../../data/navigation';

function FooterCol({ title, links }) {
  return (
    <div>
      <h3 className="text-xs font-bold uppercase text-white/40 mb-4" style={{ letterSpacing: '0.14em' }}>
        {title}
      </h3>
      <ul className="space-y-2.5" role="list">
        {links.map(link => (
          <li key={link.href}>
            <Link
              to={link.href}
              className="text-sm text-white/55 hover:text-white transition-colors duration-200"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SOCIALS = [
  { label: 'Facebook',  href: 'https://facebook.com/healthcarevolunteer', icon: 'f' },
  { label: 'Twitter/X', href: 'https://twitter.com/hcvolunteer',           icon: '𝕏' },
  { label: 'Instagram', href: 'https://instagram.com/healthcarevolunteer', icon: '◎' },
  { label: 'LinkedIn',  href: 'https://linkedin.com/company/healthcarevolunteer', icon: 'in' },
];

export default function Footer() {
  const { tx } = useLang();

  return (
    <footer role="contentinfo" className="bg-navy text-white">
      {/* Main grid */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" aria-label="HealthCare Volunteer — Home" className="flex items-center gap-2.5 mb-5">
              <img
                src="/HCV_Logo.png"
                alt="HealthCare Volunteer logo"
                className="h-12 w-auto object-contain brightness-0 invert"
                onError={e => { e.target.style.display = 'none'; }}
              />
            </Link>
            <p className="text-sm text-white/50 leading-relaxed mb-6" style={{ fontWeight: 300 }}>
              {tx.footer.tagline}
            </p>

            <div className="flex gap-3" role="list" aria-label="Social media links">
              {SOCIALS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  role="listitem"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                             text-white/60 hover:text-white border border-white/15 hover:border-mint
                             transition-all duration-200 focus-visible:ring-2 focus-visible:ring-mint focus-visible:outline-none"
                >
                  <span aria-hidden="true">{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map(col => (
            <div key={col.title} className="opacity-80">
              <FooterCol title={col.title} links={col.links} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 lg:px-16 py-5
                        flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/35">{tx.footer.copyright}</p>
          <span
            className="text-xs font-bold uppercase tracking-widest text-mint px-3 py-1 rounded-full"
            style={{ background: 'rgba(41,171,226,0.12)', border: '1px solid rgba(41,171,226,0.25)', fontSize: '0.65rem' }}
          >
            {tx.footer.nonprofit}
          </span>
        </div>
      </div>
    </footer>
  );
}
