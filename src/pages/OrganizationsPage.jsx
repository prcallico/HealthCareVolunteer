import NewsletterForm from '../components/forms/NewsletterForm';
import PageMeta from '../components/seo/PageMeta';
import { Link } from 'react-router-dom';
import PageHero from '../components/layout/PageHero';
import CTASection from '../components/ui/CTASection';

const orgTypes = [
  { icon: '🏥', title: 'NGOs & Nonprofits', desc: 'International and local non-governmental organizations running health programs.' },
  { icon: '🏨', title: 'Clinics & Hospitals', desc: 'Healthcare facilities expanding capacity through volunteer professionals.' },
  { icon: '⛪', title: 'Faith-Based Organizations', desc: 'Churches and faith communities operating medical missions and outreach.' },
  { icon: '🎓', title: 'Universities', desc: 'Medical and nursing schools providing student volunteer placements.' },
  { icon: '🌍', title: 'Medical Missions', desc: 'Dedicated mission organizations coordinating short-term healthcare deployments.' },
  { icon: '🏛️', title: 'Community Groups', desc: 'Local health committees and community-led health initiatives.' },
];
const benefits = [
  { icon: '📋', title: 'Post Opportunities', desc: 'List your volunteer needs to our network of 293,000+ registered healthcare volunteers.' },
  { icon: '👥', title: 'Recruit Volunteers', desc: 'Connect with physicians, nurses, dentists, students, and public health professionals.' },
  { icon: '📁', title: 'Manage Applications', desc: 'Review and approve volunteer applicants through a streamlined dashboard.' },
  { icon: '💰', title: 'Receive Donations', desc: 'Enable donor support for your specific programs through our platform.' },
  { icon: '⭐', title: 'Build Credibility', desc: 'Get verified status and display trust badges that attract quality volunteers and donors.' },
  { icon: '📊', title: 'Report Impact', desc: 'Document and share your program outcomes to attract ongoing support.' },
];
const onboardingSteps = [
  { n: '1', title: 'Create Profile', desc: 'Register your organization with contact information, mission, and program details.' },
  { n: '2', title: 'Submit Verification', desc: 'Upload organizational documents, tax status, and program information for review.' },
  { n: '3', title: 'Add Contact Person', desc: 'Designate a program coordinator to manage volunteer communications.' },
  { n: '4', title: 'Post Opportunity', desc: 'List your volunteer needs with dates, roles, credentials, and logistics.' },
  { n: '5', title: 'Receive Applicants', desc: 'Review qualified volunteer applications and manage your pipeline.' },
  { n: '6', title: 'Approve Volunteers', desc: 'Confirm participants and send orientation materials and logistics details.' },
  { n: '7', title: 'Report Outcomes', desc: 'Submit impact data after your program to build credibility and attract future volunteers.' },
];
export default function OrganizationsPage() {
  return (
    <main>
      <PageMeta
        title="For Organizations"
        description="Post healthcare volunteer opportunities and connect with qualified medical professionals. Join 3,900+ partner organizations worldwide."
        canonical="/organizations"
      />
      <PageHero
        badge="For Organizations"
        title="Recruit Healthcare Volunteers for Your Mission"
        subtitle="HealthCare Volunteer helps organizations connect with healthcare professionals, students, donors, and service-minded volunteers to expand their impact."
        ctas={[
          { href: '/login', label: 'Register Your Organization' },
          { href: '#guide', label: 'Learn More' },
        ]}
      />
      {/* Org types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-teal-50 text-brand-teal border border-teal-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Who We Serve
            </span>
            <h2 className="section-heading mb-4">Organizations We Partner With</h2>
            <p className="section-sub">We work with a wide range of organizations delivering healthcare to underserved communities.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {orgTypes.map(o => (
              <div key={o.title} className="card p-6 hover:-translate-y-1 transition-transform duration-300">
                <div className="text-3xl mb-4">{o.icon}</div>
                <h3 className="font-display font-bold text-brand-navy text-xl mb-2">{o.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Benefits */}
      <section className="py-20 bg-brand-light" id="partner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-blue-50 text-brand-blue border border-blue-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Platform Benefits
            </span>
            <h2 className="section-heading mb-4">Everything Your Organization Needs</h2>
            <p className="section-sub">A complete platform to recruit, manage, and report on your healthcare volunteer programs.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map(b => (
              <div key={b.title} className="card p-6 hover:-translate-y-1 transition-transform duration-300">
                <div className="text-3xl mb-4">{b.icon}</div>
                <h3 className="font-display font-bold text-brand-navy text-xl mb-2">{b.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Onboarding steps */}
      <section className="py-20 bg-white" id="guide">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-green-50 text-brand-green border border-green-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              How to Get Started
            </span>
            <h2 className="section-heading mb-4">From Registration to Impact</h2>
            <p className="section-sub">A streamlined seven-step process to get your organization verified and recruiting volunteers.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {onboardingSteps.map((s, i) => (
              <div key={s.n} className={`card p-6 ${i === 6 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-white text-sm mb-4 ${
                  i < 2 ? 'bg-brand-blue' : i < 4 ? 'bg-brand-teal' : i < 6 ? 'bg-brand-green' : 'bg-brand-navy'
                }`}>
                  {s.n}
                </div>
                <h3 className="font-display font-bold text-brand-navy text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/login" className="btn-primary text-lg px-8 py-4">
              Register Your Organization
            </Link>
          </div>
        </div>
      </section>
      {/* Stats */}
      <section className="py-16 bg-gradient-to-br from-brand-navy to-brand-teal text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display font-bold text-3xl mb-10">Trusted by Organizations Worldwide</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { v: '3,900+', l: 'Partner Organizations' },
              { v: '12.5M+', l: 'Opportunity Searches' },
              { v: '293K+', l: 'Volunteer Connections' },
              { v: '$1.7M+', l: 'Donations Facilitated' },
            ].map(s => (
              <div key={s.l}>
                <div className="font-display font-bold text-4xl text-brand-blue mb-2">{s.v}</div>
                <div className="text-white/70 text-sm">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Ready to Expand Your Mission?"
        subtitle="Register your organization today and connect with thousands of healthcare volunteers."
        primaryLabel="Register Now"
        primaryPath="/login"
        secondaryLabel="Contact Us"
        secondaryPath="/contact"
        tertiaryLabel="Post an Opportunity"
        tertiaryPath="/login"
      />
      <NewsletterForm />
    </main>
  );
}