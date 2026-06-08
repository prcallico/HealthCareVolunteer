import { Link } from 'react-router-dom';

/**
 * PageHero — reusable inner-page hero section.
 * Props: badge, title, subtitle, ctas[], centered
 */
export default function PageHero({ badge, title, subtitle, ctas = [], centered = false }) {
  return (
    <section
      aria-label={`${title} page header`}
      className="relative overflow-hidden py-24 px-6 md:px-12 lg:px-16 hero-gradient"
    >
      {/* Mesh */}
      <div className="absolute inset-0 pointer-events-none hero-mesh" aria-hidden="true" />
      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: 'linear-gradient(rgba(41,171,226,0.07) 1px,transparent 1px),linear-gradient(90deg,rgba(41,171,226,0.07) 1px,transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%,black 20%,transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%,black 20%,transparent 100%)',
        }}
      />

      <div className={`relative max-w-screen-xl mx-auto ${centered ? 'text-center' : ''}`}>
        {badge && (
          <div
            className={`hero-pill mb-7 ${centered ? 'mx-auto' : ''}`}
            style={{ display: 'inline-flex' }}
            aria-label={`Page category: ${badge}`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-mint animate-blink" aria-hidden="true" />
            {badge}
          </div>
        )}

        <h1
          className="font-display text-brand-text"
          style={{ fontSize: 'clamp(2.6rem,5.5vw,4.8rem)', fontWeight: 400, lineHeight: 1.05, letterSpacing: '-0.03em', marginBottom: '1.4rem' }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            className="text-brand-muted max-w-2xl"
            style={{
              fontSize: '1.1rem', lineHeight: 1.75, fontWeight: 300, marginBottom: '2.5rem',
              ...(centered ? { marginLeft: 'auto', marginRight: 'auto' } : {}),
            }}
          >
            {subtitle}
          </p>
        )}

        {ctas.length > 0 && (
          <div className={`flex flex-wrap gap-3 ${centered ? 'justify-center' : ''}`}>
            {ctas.map((cta, i) =>
              cta.href?.startsWith('http') ? (
                <a key={i} href={cta.href} className={i === 0 ? 'btn-primary' : 'btn-outline'}>
                  {cta.label}
                </a>
              ) : (
                <Link key={i} to={cta.href} className={i === 0 ? 'btn-primary' : 'btn-outline'}>
                  {cta.label}
                </Link>
              )
            )}
          </div>
        )}
      </div>
    </section>
  );
}
