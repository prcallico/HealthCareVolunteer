import CTASection from '../components/ui/CTASection';
import PageMeta from '../components/seo/PageMeta';
import PageHero from '../components/layout/PageHero';

const timeline = [
  { year: '2004', event: 'HealthCare Volunteer founded with a mission to connect healthcare professionals with volunteer opportunities.' },
  { year: '2008', event: 'Platform launches public-facing volunteer opportunity database, reaching 10,000+ users.' },
  { year: '2012', event: 'Guatemala chapter established with first medical missions in Alta Verapaz.' },
  { year: '2016', event: 'Crossed 100,000 volunteer connections milestone. Dental and maternal health programs expand.' },
  { year: '2019', event: 'Partnership network grows to 2,000+ organizations across Central America and the US.' },
  { year: '2022', event: 'Platform redesign and impact dashboard launch. Donations facilitated pass $1M milestone.' },
  { year: '2024', event: '293,000+ volunteer connections, 191,000+ patient connections, $1.7M+ in donations facilitated.' },
  { year: '2026', event: 'New platform launch with expanded Guatemala chapter, donor tools, and organization dashboard.' },
];
const leadership = [
  { name: 'Executive Director', desc: 'Strategic leadership, donor relations, and organizational development.' },
  { name: 'Director of Volunteer Programs', desc: 'Volunteer recruitment, credentialing, and opportunity coordination.' },
  { name: 'Guatemala Program Lead', desc: 'In-country program management, community partnerships, and local operations.' },
  { name: 'Director of Development', desc: 'Fundraising strategy, donor relations, and grant management.' },
  { name: 'Technology & Operations', desc: 'Platform development, data management, and operational systems.' },
];
export default function AboutPage() {
  return (
    <main>
      <PageMeta
        title="About Us"
        description="Learn about HealthCare Volunteer's mission, 20-year history, leadership team, and financial transparency as a 501(c)(3) nonprofit."
        canonical="/about"
      />
      <PageHero
        badge="About Us"
        title="Connecting Care. Building Access. Changing Lives."
        subtitle="HealthCare Volunteer has spent over two decades connecting healthcare professionals, donors, and organizations with underserved communities who need care most."
      />
      {/* Mission & Vision */}
      <section className="py-20 bg-white" id="mission">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10">
            <div className="card p-8 border-t-4 border-brand-blue">
              <div className="text-4xl mb-4">🎯</div>
              <h2 className="font-display font-bold text-brand-navy text-2xl mb-4">Our Mission</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                HealthCare Volunteer exists to improve access to healthcare by connecting volunteers, donors, and organizations with communities that need medical, dental, and public health support.
              </p>
            </div>
            <div className="card p-8 border-t-4 border-brand-teal">
              <div className="text-4xl mb-4">🌟</div>
              <h2 className="font-display font-bold text-brand-navy text-2xl mb-4">Our Vision</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                A world where every community can access compassionate healthcare support through coordinated volunteer service and global partnership.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Values */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading mb-4">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '❤️', title: 'Compassion', desc: 'We center human dignity and compassionate care in everything we do.' },
              { icon: '🤝', title: 'Partnership', desc: 'We build genuine partnerships with communities, not just short-term service delivery.' },
              { icon: '📊', title: 'Transparency', desc: 'We maintain open, honest reporting on program outcomes and finances.' },
              { icon: '⭐', title: 'Excellence', desc: 'We hold ourselves to the highest standards in volunteer quality and program design.' },
            ].map(v => (
              <div key={v.title} className="card p-6 text-center">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-display font-bold text-brand-navy text-xl mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* History Timeline */}
      <section className="py-20 bg-white" id="history">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading mb-4">Our History</h2>
            <p className="section-sub">Two decades of connecting healthcare volunteers with communities in need.</p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-blue to-brand-teal" />
            <div className="space-y-8">
              {timeline.map((t) => (
                <div key={t.year} className="flex gap-6 pl-20 relative">
                  <div className="absolute left-4 top-1 w-8 h-8 rounded-full bg-white border-2 border-brand-blue flex items-center justify-center z-10 flex-shrink-0">
                    <div className="w-2 h-2 rounded-full bg-brand-blue" />
                  </div>
                  <div className="card p-5 flex-1">
                    <div className="font-display font-bold text-brand-blue text-lg mb-1">{t.year}</div>
                    <p className="text-gray-600 text-sm leading-relaxed">{t.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Leadership */}
      <section className="py-20 bg-brand-light" id="leadership">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading mb-4">Leadership Team</h2>
            <p className="section-sub">Experienced nonprofit and healthcare professionals dedicated to expanding global health access.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {leadership.map(l => (
              <div key={l.name} className="card p-6 flex items-start gap-4">
                {/* Photo placeholder */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-blue/20 to-brand-navy/20 flex-shrink-0 flex items-center justify-center text-brand-navy font-bold text-lg">
                  {l.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-display font-bold text-brand-navy text-lg mb-1">{l.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{l.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-400 text-sm mt-8">Leadership bios and board information available upon request for grant reviewers and partners.</p>
        </div>
      </section>
      {/* Financial transparency */}
      <section className="py-20 bg-white" id="financials">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="section-heading mb-4">Financial Transparency</h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-10">
            As a registered U.S. 501(c)(3) nonprofit, HealthCare Volunteer maintains full financial transparency. Our annual reports, IRS Form 990, and program expenditure breakdowns are available to donors, grant reviewers, and the public.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { label: 'Program Spending', value: '85%', desc: 'Goes directly to programs' },
              { label: 'Administrative', value: '10%', desc: 'Operational costs' },
              { label: 'Fundraising', value: '5%', desc: 'Donor development' },
            ].map(f => (
              <div key={f.label} className="card p-6 text-center">
                <div className="font-display font-bold text-4xl text-brand-teal mb-2">{f.value}</div>
                <div className="font-semibold text-brand-navy mb-1">{f.label}</div>
                <div className="text-gray-400 text-sm">{f.desc}</div>
              </div>
            ))}
          </div>
          <a href="/impact#reports" className="inline-block mt-8 btn-primary">View Full Reports</a>
        </div>
      </section>
      <CTASection
        title="Join Our Mission"
        subtitle="Whether you volunteer, donate, or partner with us — you are part of a global movement to expand healthcare access."
        primaryLabel="Get Involved"
        primaryPath="/volunteer"
        secondaryLabel="Contact Us"
        secondaryPath="/contact"
      />
    </main>
  );
}