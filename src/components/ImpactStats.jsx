// Impact stats bar — matches the reference design's horizontal grid with Bebas Neue numbers

const statData = [
  { num: '3,921+', label: 'Partner Organizations' },
  { num: '12.5M+', label: 'Volunteer Searches' },
  { num: '293K+',  label: 'Registered Volunteers' },
  { num: '191K+',  label: 'Patients Reached' },
  { num: '$1.7M+', label: 'Donations Facilitated' },
];

export default function ImpactStats({ compact = false }) {
  if (compact) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {statData.map(s => (
          <div key={s.label} className="text-center">
            <div className="stat-number text-4xl">{s.num}</div>
            <div className="text-xs text-brand-muted uppercase tracking-widest mt-1" style={{ letterSpacing: '0.12em' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="section-gradient">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {statData.map((s, i) => (
          <div key={s.label}
               className="px-6 py-10 text-center transition-colors duration-200 hover:bg-mint/5"
               style={{
                 borderRight: i < statData.length - 1 ? '1px solid rgba(41,171,226,0.16)' : 'none',
               }}>
            <div className="stat-number">{s.num}</div>
            <div className="text-xs text-brand-muted uppercase tracking-widest mt-2"
                 style={{ letterSpacing: '0.12em', fontSize: '0.72rem' }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
