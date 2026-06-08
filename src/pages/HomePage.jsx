import { opportunities } from '../data/opportunities';
import PageMeta from '../components/seo/PageMeta';
import { Link } from 'react-router-dom';
import ImpactStats from '../components/ui/ImpactStats';
import OpportunityCard from '../components/ui/OpportunityCard';
import NewsletterForm from '../components/forms/NewsletterForm';

// ──────────────────────────────────────────────
// Section 1 – Hero
// ──────────────────────────────────────────────
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-brand-navy via-[#2a3a6b] to-brand-teal pt-20">
      {/* Background particles / mesh */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-brand-blue/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-20 w-[300px] h-[300px] bg-brand-teal/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-navy/30 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle, #4FC3E8 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: copy */}
          <div>
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full mb-8">
              <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-semibold">IRS 501(c)(3) Verified Nonprofit</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
              Healthcare Volunteers{' '}
              <span className="text-brand-blue">Delivering Care</span>{' '}
              Where It Is Needed Most
            </h1>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              HealthCare Volunteer connects medical professionals, students, donors, and nonprofit organizations to support underserved communities through medical missions, public health projects, dental care, health education, and humanitarian service.
            </p>
            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/volunteer"
                className="bg-brand-blue hover:bg-white hover:text-brand-navy text-white font-bold px-7 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl text-base"
              >
                Join as a Volunteer
              </Link>
              <Link to="/donate"
                className="bg-brand-gold hover:bg-amber-500 text-white font-bold px-7 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl text-base"
              >
                Donate Now
              </Link>
              <Link to="/organizations"
                className="border-2 border-white/30 hover:border-white text-white font-bold px-7 py-4 rounded-xl transition-all duration-200 hover:bg-white/10 text-base"
              >
                Post an Opportunity
              </Link>
            </div>
            {/* Trust line */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/50">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-green" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                U.S. 501(c)(3) Nonprofit
              </span>
              <span className="hidden sm:block text-white/20">|</span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-brand-blue" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                Global Health Volunteer Network
              </span>
              <span className="hidden sm:block text-white/20">|</span>
              <span className="text-white/60 font-semibold">293,000+ Volunteer Connections</span>
            </div>
          </div>
          {/* Right: visual card */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden bg-white/10 backdrop-blur-sm border border-white/20 p-6">
              {/* Placeholder hero visual — replace with real photo */}
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-gradient-to-br from-brand-blue/30 to-brand-teal/30 flex items-center justify-center mb-6">
                <div className="text-center text-white/60">
                  {/* Hero illustration/photo area */}
                  <svg className="w-24 h-24 mx-auto mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <p className="text-sm font-medium">Hero Photo — Healthcare Volunteers in the Field</p>
                  <p className="text-xs mt-1 opacity-60">Replace with actual program photography</p>
                </div>
              </div>
              {/* Mini stats overlay */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: '293K+', label: 'Volunteers' },
                  { value: '191K+', label: 'Patients' },
                  { value: '3,900+', label: 'Organizations' },
                ].map((s) => (
                  <div key={s.label} className="bg-white/10 rounded-xl p-3 text-center">
                    <div className="font-display font-bold text-xl text-white">{s.value}</div>
                    <div className="text-xs text-white/60">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-brand-gold text-white text-xs font-bold px-3 py-2 rounded-xl shadow-lg">
              🌎 Active in Guatemala
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white text-brand-navy text-xs font-bold px-3 py-2 rounded-xl shadow-lg flex items-center gap-1.5">
              <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
              Opportunities Open Now
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
// ──────────────────────────────────────────────
// Section 3 – Choose Your Path
// ──────────────────────────────────────────────
function PathCards() {
  const paths = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
        </svg>
      ),
      title: "I Want to Volunteer",
      desc: "Find medical, dental, public health, and humanitarian service opportunities around the world.",
      cta: "Find Opportunities",
      href: "/opportunities",
      color: 'brand-blue',
      bg: 'from-blue-50 to-sky-50',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
      ),
      title: "I Want to Donate",
      desc: "Support healthcare access for underserved communities through secure, tax-deductible giving.",
      cta: "Donate Today",
      href: "/donate",
      color: 'brand-gold',
      bg: 'from-amber-50 to-yellow-50',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
        </svg>
      ),
      title: "I Represent an Organization",
      desc: "Post volunteer opportunities, recruit healthcare professionals, and connect with donors.",
      cta: "Partner With Us",
      href: "/organizations",
      color: 'brand-teal',
      bg: 'from-teal-50 to-cyan-50',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/>
        </svg>
      ),
      title: "I Need Assistance",
      desc: "Connect with available healthcare support programs, community resources, or patient assistance pathways.",
      cta: "Request Help",
      href: "/contact?type=patient",
      color: 'brand-green',
      bg: 'from-green-50 to-emerald-50',
    },
  ];
  return (
    <section className="py-20 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-brand-navy/10 text-brand-navy border border-brand-navy/20 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Get Started
          </span>
          <h2 className="section-heading mb-4">Choose Your Path</h2>
          <p className="section-sub">
            Whether you are a healthcare professional, a donor, an organization, or someone in need — we have a pathway for you.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {paths.map((p) => (
            <Link
              key={p.title}
              to={p.href}
              className={`card bg-gradient-to-br ${p.bg} p-8 flex flex-col items-start gap-5 group hover:scale-105 transition-transform duration-300`}
            >
              <div className={`w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-${p.color} group-hover:shadow-md transition-shadow duration-200`}>
                {p.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-brand-navy text-xl mb-2">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
              <div className={`mt-auto flex items-center gap-2 font-semibold text-sm text-${p.color}`}>
                {p.cta}
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
// ──────────────────────────────────────────────
// Section 4 – Focus Areas
// ──────────────────────────────────────────────
function FocusAreas() {
  const areas = [
    { icon: '🩺', title: 'Medical Missions', desc: 'Primary care, preventive medicine, and chronic disease management in underserved communities.' },
    { icon: '🦷', title: 'Dental Care', desc: 'Oral health screenings, extractions, cleanings, and preventive dental education.' },
    { icon: '👶', title: 'Maternal & Child Health', desc: 'Prenatal care, safe delivery support, and early childhood health services.' },
    { icon: '🌿', title: 'Indigenous Community Health', desc: 'Culturally respectful health partnerships with Indigenous and rural communities.' },
    { icon: '📚', title: 'Public Health Education', desc: 'Community workshops on nutrition, hygiene, disease prevention, and health literacy.' },
    { icon: '📦', title: 'Medical Supplies', desc: 'Procurement, logistics, and delivery of essential medical supplies to partner clinics.' },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-teal-50 text-brand-teal border border-teal-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Programs
          </span>
          <h2 className="section-heading mb-4">Current Focus Areas</h2>
          <p className="section-sub">
            Our programs address critical gaps in healthcare access across multiple disciplines and communities.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((a) => (
            <div key={a.title} className="card p-6 hover:-translate-y-1 transition-transform duration-300 group">
              <div className="text-4xl mb-4">{a.icon}</div>
              <h3 className="font-display font-bold text-brand-navy text-lg mb-2 group-hover:text-brand-teal transition-colors">{a.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
// ──────────────────────────────────────────────
// Section 5 – Featured Opportunities
// ──────────────────────────────────────────────
function FeaturedOpportunities() {
  const featured = opportunities.filter((o) => o.featured);
  return (
    <section className="py-20 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <span className="inline-block bg-green-50 text-brand-green border border-green-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Active & Verified
            </span>
            <h2 className="section-heading mb-3">Featured Opportunities</h2>
            <p className="text-gray-500 text-lg max-w-lg">
              Current, verified volunteer opportunities available right now. All listings are reviewed and confirmed active.
            </p>
          </div>
          <Link
            to="/opportunities"
            className="flex-shrink-0 flex items-center gap-2 font-semibold text-brand-navy hover:text-brand-teal transition-colors"
          >
            View All Opportunities
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((opp) => (
            <OpportunityCard key={opp.id} opportunity={opp} />
          ))}
        </div>
      </div>
    </section>
  );
}
// ──────────────────────────────────────────────
// Section 6 – Guatemala Feature
// ──────────────────────────────────────────────
function GuatemalaFeature() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image/visual side */}
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-brand-teal/20 to-brand-navy/20 flex items-center justify-center">
              <div className="text-center text-gray-400 p-8">
                <div className="text-6xl mb-4">🇬🇹</div>
                <p className="text-sm font-medium text-gray-500">Guatemala Program Photo</p>
                <p className="text-xs text-gray-400 mt-1">Medical mission photography — Alta Verapaz</p>
              </div>
            </div>
            {/* Stats overlay */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  { v: '1,240+', l: 'Volunteers' },
                  { v: '18,000+', l: 'Patients' },
                  { v: '42', l: 'Partners' },
                ].map(s => (
                  <div key={s.l}>
                    <div className="font-display font-bold text-lg text-brand-navy">{s.v}</div>
                    <div className="text-xs text-gray-500">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Copy side */}
          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 bg-green-50 text-brand-green border border-green-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              🌎 Active Program
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-navy leading-tight mb-4">
              Expanding Healthcare Access in Guatemala
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              HealthCare Volunteer Guatemala supports rural and Indigenous communities through medical outreach, public health education, mobile clinics, volunteer coordination, and donor-supported healthcare projects.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {['Alta Verapaz', 'Cobán', 'San Marcos', 'Rural Indigenous Communities'].map(r => (
                <div key={r} className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-1.5 h-1.5 bg-brand-teal rounded-full" />
                  {r}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/guatemala" className="btn-primary">Volunteer in Guatemala</Link>
              <Link to="/donate" className="btn-secondary">Support Guatemala Programs</Link>
              <Link to="/organizations" className="text-brand-navy font-semibold hover:text-brand-teal transition-colors flex items-center gap-1">
                Partner With Us
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
// ──────────────────────────────────────────────
// Section 7 – How It Works
// ──────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    { n: '01', title: 'Create Profile', desc: 'Sign up and build your volunteer profile with credentials, specialties, languages, and availability.' },
    { n: '02', title: 'Apply', desc: 'Browse verified opportunities and apply to the programs that match your skills and interests.' },
    { n: '03', title: 'Serve', desc: 'Complete orientation, coordinate with your team, and deploy to deliver meaningful healthcare service.' },
    { n: '04', title: 'Report Impact', desc: 'Document your service outcomes, earn credentials, and contribute to our global impact data.' },
  ];
  return (
    <section className="py-20 section-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-50 text-brand-blue border border-blue-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            How It Works
          </span>
          <h2 className="section-heading mb-4">From Sign-Up to Service</h2>
          <p className="section-sub">A simple four-step process to connect you with meaningful healthcare volunteer opportunities.</p>
        </div>
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-brand-blue via-brand-teal to-brand-green" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.n} className="relative text-center">
                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 font-display font-bold text-2xl text-white shadow-lg z-10 relative ${
                  i === 0 ? 'bg-brand-blue' : i === 1 ? 'bg-brand-teal' : i === 2 ? 'bg-brand-green' : 'bg-brand-navy'
                }`}>
                  {step.n}
                </div>
                <h3 className="font-display font-bold text-brand-navy text-xl mb-3">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-12">
          <Link to="/volunteer" className="btn-primary text-base px-8 py-4">
            Get Started Today
          </Link>
        </div>
      </div>
    </section>
  );
}
// ──────────────────────────────────────────────
// Section 8 – Donor Trust
// ──────────────────────────────────────────────
function DonorTrust() {
  const amounts = [
    { val: '$25', desc: 'Supports basic patient intake and supplies' },
    { val: '$50', desc: 'Funds health education and outreach materials' },
    { val: '$100', desc: 'Helps provide medications or clinical supplies' },
    { val: '$250', desc: 'Supports a mobile clinic day' },
    { val: '$1,000+', desc: 'Sponsors a regional healthcare outreach project', featured: true },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: trust features */}
          <div>
            <span className="inline-block bg-amber-50 text-brand-gold border border-amber-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
              Donor Trust
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-navy leading-tight mb-4">
              Your Support Creates Measurable Healthcare Impact
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Every donation is tax-deductible and directed to verified healthcare programs that serve underserved communities.
            </p>
            <div className="space-y-4">
              {[
                { icon: '🔒', title: 'Secure Online Giving', desc: 'SSL-encrypted payment processing' },
                { icon: '✅', title: 'Tax-Deductible Donations', desc: 'U.S. 501(c)(3) verified — deductible to the full extent of the law' },
                { icon: '📊', title: 'Program Transparency', desc: 'Annual reports and impact data available' },
                { icon: '🧾', title: 'Automated Receipts', desc: 'Instant donation receipts for tax records' },
              ].map((f) => (
                <div key={f.title} className="flex items-start gap-4 p-4 rounded-xl bg-brand-light">
                  <div className="text-2xl">{f.icon}</div>
                  <div>
                    <div className="font-semibold text-brand-navy">{f.title}</div>
                    <div className="text-sm text-gray-500">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Right: donation amounts */}
          <div>
            <h3 className="font-display font-bold text-brand-navy text-xl mb-6">Your Donation Makes a Difference</h3>
            <div className="space-y-3">
              {amounts.map((a) => (
                <Link
                  to="/donate"
                  key={a.val}
                  className={`flex items-center justify-between p-5 rounded-xl border-2 transition-all duration-200 group ${
                    a.featured
                      ? 'border-brand-gold bg-amber-50 hover:bg-amber-100'
                      : 'border-gray-100 bg-white hover:border-brand-blue hover:bg-blue-50'
                  }`}
                >
                  <div>
                    <div className={`font-display font-bold text-2xl ${a.featured ? 'text-brand-gold' : 'text-brand-navy'}`}>{a.val}</div>
                    <div className="text-sm text-gray-500 mt-0.5">{a.desc}</div>
                  </div>
                  <div className={`btn-primary text-sm py-2 px-4 ${a.featured ? 'bg-brand-gold hover:bg-amber-500' : ''}`}>
                    Give {a.val}
                  </div>
                </Link>
              ))}
            </div>
            <Link to="/donate" className="block mt-6 btn-gold w-full justify-center text-base py-4">
              Choose Your Donation Amount
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
// ──────────────────────────────────────────────
// Section 9 – Stories of Impact
// ──────────────────────────────────────────────
function StoriesSection() {
  const stories = [
    {
      type: "Volunteer Story",
      quote: "Serving in Guatemala changed how I think about medicine. Every patient reminded me why I became a doctor.",
      name: "Dr. Maria G.", location: "Alta Verapaz, Guatemala", metric: "Served 280+ patients in one week",
      color: 'blue',
    },
    {
      type: "Patient Story",
      quote: "For the first time in years, my family had access to a real doctor. The volunteers listened and truly cared.",
      name: "Community Member", location: "Rural Alta Verapaz, Guatemala", metric: "Free primary care received",
      color: 'teal',
    },
    {
      type: "Partner Story",
      quote: "HealthCare Volunteer helped us recruit the dental team we needed to serve our most remote communities.",
      name: "Community Health Director", location: "Cobán, Guatemala", metric: "42 partner organizations supported",
      color: 'green',
    },
    {
      type: "Donor Story",
      quote: "We give because we know exactly where our donation goes and we can see the real-world impact every year.",
      name: "Family Donor", location: "United States", metric: "$1,000 sponsored a mobile clinic day",
      color: 'gold',
    },
  ];
  const colorMap = {
    blue: 'bg-blue-50 border-blue-200 text-brand-blue',
    teal: 'bg-teal-50 border-teal-200 text-brand-teal',
    green: 'bg-green-50 border-green-200 text-brand-green',
    gold: 'bg-amber-50 border-amber-200 text-brand-gold',
  };
  return (
    <section className="py-20 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block bg-purple-50 text-purple-600 border border-purple-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
            Stories
          </span>
          <h2 className="section-heading mb-4">Stories of Impact</h2>
          <p className="section-sub">Real stories from volunteers, patients, partners, and donors across our network.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stories.map((s) => (
            <div key={s.type} className="card p-6 flex flex-col gap-4">
              {/* Photo placeholder */}
              <div className={`aspect-[4/3] rounded-xl bg-gradient-to-br ${
                s.color === 'blue' ? 'from-blue-100 to-sky-100' :
                s.color === 'teal' ? 'from-teal-100 to-cyan-100' :
                s.color === 'green' ? 'from-green-100 to-emerald-100' :
                'from-amber-100 to-yellow-100'
              } flex items-center justify-center`}>
                <div className="text-center text-gray-400 text-xs p-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full mx-auto mb-2" />
                  Story Photo Placeholder
                </div>
              </div>
              <div>
                <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full border ${colorMap[s.color]} mb-3`}>
                  {s.type}
                </span>
                <p className="text-gray-700 text-sm italic leading-relaxed mb-3">"{s.quote}"</p>
                <div className="text-xs text-gray-500 mb-1">— {s.name}</div>
                <div className="text-xs text-gray-400 flex items-center gap-1 mb-3">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  </svg>
                  {s.location}
                </div>
                <div className={`text-xs font-semibold ${colorMap[s.color].split(' ').pop()}`}>📊 {s.metric}</div>
              </div>
              <Link to="/impact" className="mt-auto text-sm font-semibold text-brand-navy hover:text-brand-teal transition-colors flex items-center gap-1">
                Read More
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
// ──────────────────────────────────────────────
// Main HomePage
// ──────────────────────────────────────────────
export default function HomePage() {
  return (
    <main>
      <PageMeta
        title="Healthcare Volunteer Opportunities Worldwide"
        description="Join 293,000+ healthcare volunteers. Browse medical missions, dental outreach, and public health opportunities."
        canonical="/"
      />
      <HeroSection />
      <ImpactStats />
      <PathCards />
      <FocusAreas />
      <FeaturedOpportunities />
      <GuatemalaFeature />
      <HowItWorks />
      <DonorTrust />
      <StoriesSection />
      <NewsletterForm />
    </main>
  );
}