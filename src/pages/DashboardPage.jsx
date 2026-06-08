import { Link } from 'react-router-dom';
import PageMeta from '../components/seo/PageMeta';
import { useState } from 'react';

// TODO: Replace role selection with actual auth-based role detection
// TODO: Connect all dashboard sections to backend API
const roles = ['Volunteer', 'Organization', 'Donor', 'Admin'];
const volunteerFeatures = [
  { icon: '👤', title: 'Profile Completion', desc: '72% complete', action: 'Complete Profile', color: 'blue' },
  { icon: '🔖', title: 'Saved Opportunities', desc: '3 opportunities saved', action: 'View Saved', color: 'teal' },
  { icon: '📋', title: 'Applications', desc: '1 pending, 2 approved', action: 'View Applications', color: 'green' },
  { icon: '💬', title: 'Messages', desc: '2 unread messages', action: 'Open Messages', color: 'navy' },
  { icon: '📚', title: 'Orientation Tasks', desc: '3 tasks remaining', action: 'Continue Orientation', color: 'gold' },
  { icon: '🏆', title: 'Service History', desc: '1 completed mission', action: 'View History', color: 'blue' },
  { icon: '🎓', title: 'Certificates', desc: '1 certificate earned', action: 'Download Certificate', color: 'teal' },
];
const orgFeatures = [
  { icon: '🏥', title: 'Organization Profile', desc: 'Verification: Approved ✓', action: 'Edit Profile', color: 'teal' },
  { icon: '⭐', title: 'Verification Status', desc: 'Verified Organization', action: 'View Badge', color: 'green' },
  { icon: '📋', title: 'Post Opportunity', desc: '2 active listings', action: 'Post New', color: 'blue' },
  { icon: '👥', title: 'Manage Applicants', desc: '8 applicants pending', action: 'Review Now', color: 'gold' },
  { icon: '💰', title: 'Donation Campaigns', desc: '$2,400 raised', action: 'View Campaigns', color: 'navy' },
  { icon: '📊', title: 'Impact Reports', desc: '1 report ready', action: 'Download Report', color: 'teal' },
];
const donorFeatures = [
  { icon: '🧾', title: 'Donation History', desc: '$350 donated this year', action: 'View History', color: 'gold' },
  { icon: '🔁', title: 'Recurring Donations', desc: '$50/month active', action: 'Manage', color: 'blue' },
  { icon: '❤️', title: 'Favorite Campaigns', desc: '3 programs supported', action: 'View Favorites', color: 'teal' },
  { icon: '📰', title: 'Impact Updates', desc: '2 new updates', action: 'Read Updates', color: 'green' },
  { icon: '📄', title: 'Tax Receipts', desc: '2026 receipt available', action: 'Download Receipt', color: 'navy' },
];
const adminFeatures = [
  { icon: '👥', title: 'User Management', desc: '1,240 active users', action: 'Manage Users', color: 'navy' },
  { icon: '✓', title: 'Opportunity Approval', desc: '4 pending review', action: 'Review Now', color: 'blue' },
  { icon: '🏥', title: 'Organization Verification', desc: '2 awaiting verification', action: 'Verify Now', color: 'teal' },
  { icon: '💰', title: 'Donation Reporting', desc: '$8,400 this month', action: 'View Report', color: 'gold' },
  { icon: '📊', title: 'Impact Analytics', desc: 'Q2 2026 dashboard', action: 'View Analytics', color: 'green' },
  { icon: '📝', title: 'Content Management', desc: '5 pages, 3 blog posts', action: 'Edit Content', color: 'navy' },
  { icon: '📧', title: 'Email Campaigns', desc: 'Next send: June 15', action: 'Manage Campaigns', color: 'blue' },
  { icon: '🛡️', title: 'Compliance Review', desc: 'All reports current', action: 'View Compliance', color: 'teal' },
];
const colorClass = {
  blue: 'bg-blue-50 text-brand-blue border-blue-100',
  teal: 'bg-teal-50 text-brand-teal border-teal-100',
  green: 'bg-green-50 text-brand-green border-green-100',
  navy: 'bg-indigo-50 text-brand-navy border-indigo-100',
  gold: 'bg-amber-50 text-brand-gold border-amber-100',
};
function FeatureCard({ feature }) {
  return (
    <div className="card p-5 hover:-translate-y-0.5 transition-transform duration-200">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-3 border ${colorClass[feature.color]}`}>
        {feature.icon}
      </div>
      <h4 className="font-display font-bold text-brand-navy text-base mb-0.5">{feature.title}</h4>
      <p className="text-gray-400 text-xs mb-3">{feature.desc}</p>
      <button className="text-xs font-semibold text-brand-teal hover:text-brand-navy transition-colors flex items-center gap-1">
        {feature.action}
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/>
        </svg>
      </button>
    </div>
  );
}
export default function DashboardPage() {
  const [activeRole, setActiveRole] = useState('Volunteer');
  const features = {
    Volunteer: volunteerFeatures,
    Organization: orgFeatures,
    Donor: donorFeatures,
    Admin: adminFeatures,
  };
  return (
    <main className="min-h-screen bg-brand-light pt-20">
      <PageMeta
        title="Dashboard"
        description="Manage your HealthCare Volunteer profile, volunteer applications, donations, and impact."
        canonical="/dashboard"
      />
      {/* Dashboard header */}
      <div className="bg-gradient-to-r from-brand-navy to-brand-teal text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-white/60 text-sm font-medium mb-1">HealthCare Volunteer Dashboard</p>
              <h1 className="font-display font-bold text-3xl">Welcome Back</h1>
              <p className="text-white/70 text-sm mt-1">
                {/* TODO: Replace with actual user name from auth context */}
                Select your role to preview your dashboard
              </p>
            </div>
            <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl p-1">
              {roles.map(role => (
                <button
                  key={role}
                  onClick={() => setActiveRole(role)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                    activeRole === role ? 'bg-white text-brand-navy shadow-sm' : 'text-white/70 hover:text-white'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Dashboard content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Notice banner */}
        <div className="card p-4 mb-8 flex items-start gap-3 border-l-4 border-brand-blue bg-blue-50">
          <svg className="w-5 h-5 text-brand-blue flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
          </svg>
          <div>
            <div className="font-semibold text-brand-navy text-sm">Dashboard Preview Mode</div>
            <div className="text-sm text-gray-500">
              This is a frontend placeholder. Connect to your backend API and authentication system to enable full functionality.
              {/* TODO: Remove this notice when backend is connected */}
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-brand-navy text-2xl">{activeRole} Dashboard</h2>
          <div className="text-sm text-gray-400">
            {features[activeRole].length} modules available
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features[activeRole].map((feature) => (
            <FeatureCard key={feature.title} feature={feature} />
          ))}
        </div>
        {/* Quick links */}
        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          <Link to="/opportunities" className="card p-5 flex items-center gap-3 hover:border-brand-blue/30 hover:border-2 transition-all">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-brand-blue">🔍</div>
            <div>
              <div className="font-semibold text-brand-navy text-sm">Browse Opportunities</div>
              <div className="text-xs text-gray-400">Find your next mission</div>
            </div>
          </Link>
          <Link to="/donate" className="card p-5 flex items-center gap-3 hover:border-amber-200 hover:border-2 transition-all">
            <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-brand-gold">💛</div>
            <div>
              <div className="font-semibold text-brand-navy text-sm">Make a Donation</div>
              <div className="text-xs text-gray-400">Support active programs</div>
            </div>
          </Link>
          <Link to="/impact" className="card p-5 flex items-center gap-3 hover:border-teal-200 hover:border-2 transition-all">
            <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-brand-teal">📊</div>
            <div>
              <div className="font-semibold text-brand-navy text-sm">View Global Impact</div>
              <div className="text-xs text-gray-400">See program outcomes</div>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}