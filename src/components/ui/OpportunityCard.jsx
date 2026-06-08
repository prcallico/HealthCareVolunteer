import { Link } from 'react-router-dom';

export default function OpportunityCard({ opp }) {
  const {
    id, title, organization, location, dates, duration,
    description, roles = [], languages = [], cost,
    featured, spotsLeft, status,
  } = opp;

  return (
    <article
      className="bg-white rounded-xl3 overflow-hidden transition-all duration-300 hover:-translate-y-1"
      style={{
        border: featured ? '1px solid rgba(41,171,226,0.35)' : '1px solid rgba(41,171,226,0.16)',
        boxShadow: featured ? '0 4px 24px rgba(41,171,226,0.12)' : '0 2px 16px rgba(41,171,226,0.08)',
      }}
    >
      {/* Top accent line */}
      <div className="h-1 w-full" style={{ background: featured ? '#29ABE2' : 'rgba(41,171,226,0.25)' }} />

      <div className="p-6">
        {/* Badges row */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {status === 'Verified' && (
            <span className="badge-verified text-xs px-2.5 py-0.5">✓ Verified</span>
          )}
          {featured && (
            <span className="badge text-xs px-2.5 py-0.5"
                  style={{ background: 'rgba(212,130,10,0.10)', color: '#D4820A', border: '1px solid rgba(212,130,10,0.25)' }}>
              Featured
            </span>
          )}
          {spotsLeft && spotsLeft <= 10 && (
            <span className="badge text-xs px-2.5 py-0.5"
                  style={{ background: 'rgba(212,64,53,0.08)', color: '#D44035', border: '1px solid rgba(212,64,53,0.22)' }}>
              {spotsLeft} spots left
            </span>
          )}
        </div>

        {/* Title & org */}
        <h3 className="font-display font-normal text-brand-text mb-1 leading-tight"
            style={{ fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
          {title}
        </h3>
        <p className="text-xs text-mint font-semibold uppercase tracking-widest mb-3"
           style={{ letterSpacing: '0.1em' }}>
          {organization}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-brand-muted mb-4">
          <span>📍 {location}</span>
          <span>📅 {dates}</span>
          <span>⏱ {duration}</span>
        </div>

        {/* Description */}
        <p className="text-sm text-brand-muted leading-relaxed mb-4 line-clamp-2" style={{ fontWeight: 300 }}>
          {description}
        </p>

        {/* Roles */}
        {roles.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {roles.slice(0, 4).map(r => (
              <span key={r} className="text-xs px-2.5 py-0.5 rounded-full font-medium"
                    style={{ background: 'rgba(41,171,226,0.09)', color: '#29ABE2' }}>
                {r}
              </span>
            ))}
            {roles.length > 4 && (
              <span className="text-xs px-2.5 py-0.5 rounded-full text-brand-muted"
                    style={{ background: 'rgba(41,171,226,0.06)' }}>
                +{roles.length - 4} more
              </span>
            )}
          </div>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <p className="text-xs text-brand-muted mb-4">
            🌐 {languages.join(' · ')}
          </p>
        )}

        {/* Cost */}
        {cost && (
          <p className="text-xs text-brand-muted mb-5" style={{ fontWeight: 500 }}>💰 {cost}</p>
        )}

        {/* CTA */}
        <Link
          to={`/opportunities?id=${id}`}
          className="btn-primary w-full justify-center text-xs py-2.5"
        >
          Apply Now →
        </Link>
      </div>
    </article>
  );
}
