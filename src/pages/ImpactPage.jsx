import { programImpact, countryStats } from '../data/impactStats';
import PageMeta from '../components/seo/PageMeta';
import PageHero from '../components/layout/PageHero';
import ImpactStats from '../components/ui/ImpactStats';
import CTASection from '../components/ui/CTASection';

const reports = [
  { title: '2026 Annual Impact Report', desc: 'Comprehensive review of volunteer, donor, and patient outcomes.', status: 'Available', icon: '📊' },
  { title: 'Guatemala Program Report', desc: 'Detailed outcomes from all Guatemala chapter programs.', status: 'Available', icon: '🇬🇹' },
  { title: 'Financial Transparency Report', desc: 'Full breakdown of donations received and program expenditures.', status: 'Available', icon: '💰' },
  { title: 'Volunteer Outcomes Study', desc: 'Analysis of volunteer placements, credentials, and service hours.', status: 'Coming Soon', icon: '👥' },
];
const stories = [
  {
    category: 'Volunteer Story',
    title: 'A Week That Changed Everything',
    desc: 'Dr. Anita Reyes shares how a seven-day mission in Alta Verapaz transformed her understanding of global health inequity.',
    location: 'Alta Verapaz, Guatemala',
    metric: '280+ patients seen in one week',
    color: 'blue',
  },
  {
    category: 'Patient Story',
    title: 'A Mother\'s First Prenatal Visit',
    desc: 'For Elena, a 26-year-old in a remote highland community, the mobile clinic was her first contact with formal prenatal care.',
    location: 'Rural Alta Verapaz, Guatemala',
    metric: 'First prenatal care received',
    color: 'teal',
  },
  {
    category: 'Partner Story',
    title: 'Building Local Health Capacity',
    desc: 'Community Health Director Mario Choc explains how volunteer partnerships helped train local health promoters.',
    location: 'Cobán, Guatemala',
    metric: '12 local health promoters trained',
    color: 'green',
  },
  {
    category: 'Donor Story',
    title: 'Why Our Family Gives Every Year',
    desc: 'The Ramirez family has supported HealthCare Volunteer for 4 years — their story of giving and its visible impact.',
    location: 'Houston, Texas, USA',
    metric: '$4,000 donated over 4 years',
    color: 'gold',
  },
];
const colorMap = {
  blue: 'bg-blue-50 text-brand-blue border-blue-200',
  teal: 'bg-teal-50 text-brand-teal border-teal-200',
  green: 'bg-green-50 text-brand-green border-green-200',
  gold: 'bg-amber-50 text-brand-gold border-amber-200',
};
export default function ImpactPage() {
  return (
    <main>
      <PageMeta
        title="Our Impact"
        description="See the measurable impact: 293,000+ volunteers, 191,000+ patients served, and $1.7M+ in donations facilitated since 2005."
        canonical="/impact"
      />
      <PageHero
        badge="Impact & Transparency"
        title="Measurable Healthcare Impact Around the World"
        subtitle="Every number tells a story. Explore our program outcomes, volunteer impact, and financial transparency to understand the difference your support makes."
        ctas={[
          { href: '#reports', label: 'View Reports' },
          { href: '#stories', label: 'Read Stories' },
        ]}
      />
      {/* Full impact stats */}
      <ImpactStats />
      {/* Program impact */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading mb-4">Impact by Program</h2>
            <p className="section-sub">Measurable outcomes across all active program areas.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programImpact.map(p => (
              <div key={p.program} className="card p-6">
                <h3 className="font-display font-bold text-brand-navy text-xl mb-2">{p.program}</h3>
                <div className="text-brand-teal font-bold text-lg">{p.impact}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Country breakdown */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading mb-4">Impact by Country</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-left py-4 px-4 font-semibold text-gray-500 text-sm">Country</th>
                  <th className="text-right py-4 px-4 font-semibold text-gray-500 text-sm">Volunteers</th>
                  <th className="text-right py-4 px-4 font-semibold text-gray-500 text-sm">Patients Served</th>
                  <th className="text-right py-4 px-4 font-semibold text-gray-500 text-sm">Partners</th>
                </tr>
              </thead>
              <tbody>
                {countryStats.map((c, i) => (
                  <tr key={c.country} className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-brand-light/50' : 'bg-white'}`}>
                    <td className="py-4 px-4 font-semibold text-brand-navy">{c.country}</td>
                    <td className="py-4 px-4 text-right text-gray-600">{c.volunteers.toLocaleString()}+</td>
                    <td className="py-4 px-4 text-right text-gray-600">{c.patients.toLocaleString()}+</td>
                    <td className="py-4 px-4 text-right text-gray-600">{c.partners}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      {/* Reports */}
      <section className="py-20 bg-brand-light" id="reports">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading mb-4">Reports & Transparency</h2>
            <p className="section-sub">We believe in full transparency with our donors, volunteers, and partners.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {reports.map(r => (
              <div key={r.title} className="card p-6 flex items-start gap-4">
                <div className="text-4xl">{r.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display font-bold text-brand-navy text-lg">{r.title}</h3>
                    <span className={`badge text-xs border ${r.status === 'Available' ? 'badge-verified' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
                      {r.status}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm mb-3">{r.desc}</p>
                  {r.status === 'Available' ? (
                    <button className="text-sm font-semibold text-brand-navy hover:text-brand-teal transition-colors flex items-center gap-1">
                      Download PDF
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                      </svg>
                    </button>
                  ) : (
                    <span className="text-sm text-gray-400">Coming soon — check back</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Stories */}
      <section className="py-20 bg-white" id="stories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading mb-4">Stories of Impact</h2>
            <p className="section-sub">Real experiences from volunteers, patients, partners, and donors.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {stories.map(s => (
              <div key={s.title} className="card p-6">
                <span className={`inline-block badge border text-xs mb-4 ${colorMap[s.color]}`}>{s.category}</span>
                <h3 className="font-display font-bold text-brand-navy text-xl mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400 flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    </svg>
                    {s.location}
                  </span>
                  <span className="font-semibold text-brand-teal text-xs">📊 {s.metric}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Be Part of the Impact"
        subtitle="Volunteer, donate, or partner with us to expand healthcare access to more communities."
        primaryLabel="Join as a Volunteer"
        primaryPath="/volunteer"
        secondaryLabel="Donate Now"
        secondaryPath="/donate"
        tertiaryLabel="Partner With Us"
        tertiaryPath="/organizations"
      />
    </main>
  );
}