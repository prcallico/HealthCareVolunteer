import { Link } from 'react-router-dom';

export default function CTASection({
  eyebrow = 'Get Started',
  title = 'Ready to make a difference?',
  subtitle = 'Join thousands of healthcare professionals and donors who are changing lives.',
  primary = { label: 'Join as Volunteer', href: '/volunteer' },
  secondary = { label: 'Donate Now', href: '/donate' },
  variant = 'dark', // 'dark' | 'mint' | 'light'
}) {
  const isDark = variant === 'dark';
  const isMint = variant === 'mint';

  const bg = isDark ? 'bg-navy'
           : isMint  ? 'bg-mint'
           :           'hero-gradient';

  return (
    <section className={`${bg} py-20 px-8 md:px-16 lg:px-20`}>
      <div className="max-w-screen-xl mx-auto text-center">

        {eyebrow && (
          <p className={`text-xs font-bold uppercase tracking-widest mb-4 ${isDark || isMint ? 'text-white/60' : 'text-mint'}`}
             style={{ letterSpacing: '0.18em' }}>
            {eyebrow}
          </p>
        )}

        <h2 className={`font-display font-normal mb-4 ${isDark || isMint ? 'text-white' : 'text-brand-text'}`}
            style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', letterSpacing: '-0.025em', lineHeight: 1.1 }}>
          {title}
        </h2>

        <p className={`max-w-xl mx-auto mb-10 ${isDark || isMint ? 'text-white/65' : 'text-brand-muted'}`}
           style={{ fontSize: '1rem', lineHeight: 1.75, fontWeight: 300 }}>
          {subtitle}
        </p>

        <div className="flex flex-wrap gap-3 justify-center">
          {primary && (
            primary.href.startsWith('http') ? (
              <a href={primary.href}
                 className={isDark ? 'btn-primary' : isMint ? 'inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-mint font-bold text-sm transition-all duration-200 hover:-translate-y-0.5' : 'btn-primary'}>
                {primary.label}
              </a>
            ) : (
              <Link to={primary.href}
                    className={isDark ? 'btn-primary' : isMint ? 'inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white text-mint font-bold text-sm transition-all duration-200 hover:-translate-y-0.5' : 'btn-primary'}>
                {primary.label}
              </Link>
            )
          )}
          {secondary && (
            secondary.href.startsWith('http') ? (
              <a href={secondary.href}
                 className={isDark || isMint ? 'inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-all duration-200' : 'btn-outline'}>
                {secondary.label}
              </a>
            ) : (
              <Link to={secondary.href}
                    className={isDark || isMint ? 'inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-all duration-200' : 'btn-outline'}>
                {secondary.label}
              </Link>
            )
          )}
        </div>

      </div>
    </section>
  );
}
