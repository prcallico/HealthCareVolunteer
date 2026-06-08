import NewsletterForm from '../components/forms/NewsletterForm';
import PageMeta from '../components/seo/PageMeta';
import { Link } from 'react-router-dom';
import PageHero from '../components/layout/PageHero';
import CTASection from '../components/ui/CTASection';

const volunteerTypes = [
  { icon: '👨‍⚕️', title: 'Physicians', desc: 'General practitioners, specialists, and surgeons providing direct medical care.' },
  { icon: '👩‍⚕️', title: 'Nurses', desc: 'RNs, LPNs, NPs, and CNAs supporting clinical and community health programs.' },
  { icon: '🦷', title: 'Dental Professionals', desc: 'Dentists, hygienists, and dental assistants delivering oral healthcare.' },
  { icon: '🎓', title: 'Students', desc: 'Medical, nursing, dental, and public health students gaining field experience under supervision.' },
  { icon: '🌍', title: 'Public Health Workers', desc: 'Epidemiologists, health educators, and community health workers.' },
  { icon: '🗣️', title: 'Interpreters', desc: 'Medical interpreters fluent in Spanish, Q\'eqchi\', or other languages.' },
  { icon: '💊', title: 'Pharmacists', desc: 'Clinical pharmacists supporting medication management and patient education.' },
  { icon: '🤝', title: 'General Volunteers', desc: 'Skilled non-clinical volunteers supporting logistics, supply, and coordination.' },
];
const onboardingSteps = [
  { n: '1', title: 'Create Account', desc: 'Register with your name, email, and professional background.' },
  { n: '2', title: 'Complete Profile', desc: 'Add your credentials, specialties, languages, and availability.' },
  { n: '3', title: 'Add Credentials', desc: 'Upload licenses, certifications, and references for verification.' },
  { n: '4', title: 'Search Opportunities', desc: 'Browse verified opportunities by location, type, date, and specialty.' },
  { n: '5', title: 'Apply', desc: 'Submit your application and await confirmation from the hosting organization.' },
  { n: '6', title: 'Receive Approval', desc: 'Get notified and complete pre-deployment orientation materials.' },
  { n: '7', title: 'Complete Orientation', desc: 'Review safety, cultural, and medical protocols for your destination.' },
  { n: '8', title: 'Serve & Report Impact', desc: 'Deploy, serve your community, and document your health outcomes.' },
];
export default function VolunteerPage() {
  return (
    <main>
      <PageMeta
        title="Volunteer"
        description="Healthcare professionals and students: find vetted volunteer opportunities in medical missions, dental outreach, and public health programs."
        canonical="/volunteer"
      />
      <PageHero
        badge="Healthcare Volunteers"
        title="Use Your Skills to Serve Communities in Need"
        subtitle="Whether you are a physician, nurse, dentist, pharmacist, student, interpreter, public health worker, or general volunteer, HealthCare Volunteer helps connect you with meaningful service opportunities worldwide."
        ctas={[
          { href: '/login', label: 'Create Volunteer Profile' },
          { href: '/opportunities', label: 'Browse Opportunities' },
        ]}
      />
      {/* Volunteer Types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-blue-50 text-brand-blue border border-blue-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Who Can Volunteer
            </span>
            <h2 className="section-heading mb-4">All Healthcare Disciplines Welcome</h2>
            <p className="section-sub">
              From licensed physicians to compassionate students — every role contributes to expanding healthcare access.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {volunteerTypes.map((v) => (
              <div key={v.title} className="card p-6 text-center hover:-translate-y-1 transition-transform duration-300">
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-display font-bold text-brand-navy text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Onboarding Flow */}
      <section className="py-20 bg-brand-light" id="guide">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block bg-teal-50 text-brand-teal border border-teal-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              How to Get Started
            </span>
            <h2 className="section-heading mb-4">Your Volunteer Journey</h2>
            <p className="section-sub">Eight simple steps from signup to service — we guide you every step of the way.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {onboardingSteps.map((step, i) => (
              <div key={step.n} className="card p-6 relative">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-white text-sm mb-4 ${
                  i < 2 ? 'bg-brand-blue' : i < 4 ? 'bg-brand-teal' : i < 6 ? 'bg-brand-green' : 'bg-brand-navy'
                }`}>
                  {step.n}
                </div>
                <h3 className="font-display font-bold text-brand-navy text-lg mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/login" className="btn-primary text-lg px-8 py-4">
              Create Your Volunteer Profile
            </Link>
          </div>
        </div>
      </section>
      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="section-heading mb-4">Why Volunteers Choose HealthCare Volunteer</h2>
          <p className="section-sub mb-12">A trusted platform built by healthcare professionals for healthcare professionals.</p>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              { icon: '✓', title: 'Verified Opportunities', desc: 'Every listing is reviewed and confirmed with the hosting organization before it goes live.' },
              { icon: '🛡️', title: 'Safety First', desc: 'We provide safety briefings, cultural orientation, and in-country support resources.' },
              { icon: '📄', title: 'Credential Recognition', desc: 'Document your volunteer service for CME credits, licensing, and professional development.' },
            ].map(b => (
              <div key={b.title} className="text-center">
                <div className="w-16 h-16 bg-brand-light rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl">
                  {b.icon}
                </div>
                <h3 className="font-display font-bold text-brand-navy text-xl mb-2">{b.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Ready to Start Volunteering?"
        subtitle="Create your free volunteer profile and start browsing verified healthcare opportunities around the world."
        primaryLabel="Create Volunteer Profile"
        primaryPath="/login"
        secondaryLabel="Browse Opportunities"
        secondaryPath="/opportunities"
      />
      <NewsletterForm />
    </main>
  );
}