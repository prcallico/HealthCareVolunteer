import { opportunities } from '../data/opportunities';
import PageMeta from '../components/seo/PageMeta';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import CTASection from '../components/ui/CTASection';
import NewsletterForm from '../components/forms/NewsletterForm';

const regions = [
  {
    name: 'Alta Verapaz',
    nameEs: 'Alta Verapaz',
    desc: 'Remote highland communities with significant Indigenous Maya Q\'eqchi\' populations and limited healthcare infrastructure.',
    descEs: 'Comunidades remotas en las tierras altas con importantes poblaciones indígenas Maya Q\'eqchi\' e infraestructura de salud limitada.',
    icon: '🏔️',
    programs: ['Medical Missions', 'Maternal Health', 'Child Health'],
  },
  {
    name: 'Cobán',
    nameEs: 'Cobán',
    desc: 'Regional hub for dental and primary care outreach, supporting surrounding rural and Indigenous communities.',
    descEs: 'Centro regional para atención dental y primaria, apoyando comunidades rurales e indígenas circundantes.',
    icon: '🏙️',
    programs: ['Dental Outreach', 'Public Health Education'],
  },
  {
    name: 'San Marcos',
    nameEs: 'San Marcos',
    desc: 'Western highland communities near the Mexican border with ongoing public health and nutrition programs.',
    descEs: 'Comunidades del altiplano occidental cerca de la frontera con México con programas continuos de salud pública y nutrición.',
    icon: '🌋',
    programs: ['Nutrition Programs', 'Community Health'],
  },
  {
    name: 'Rural Indigenous Communities',
    nameEs: 'Comunidades Indígenas Rurales',
    desc: 'Partnership with Indigenous community health networks to provide culturally respectful, locally led healthcare access.',
    descEs: 'Asociación con redes comunitarias de salud indígenas para brindar acceso a atención médica culturalmente respetuosa y liderada localmente.',
    icon: '🌿',
    programs: ['Cultural Health Partnerships', 'Traditional Medicine Integration'],
  },
];
const programAreas = [
  { icon: '🩺', en: 'Rural Medical Missions', es: 'Jornadas Médicas Rurales', desc: 'Multidisciplinary teams delivering primary and preventive care to remote highland communities.' },
  { icon: '🌿', en: 'Indigenous Health Outreach', es: 'Atención a Comunidades Indígenas', desc: 'Culturally respectful health partnerships built on community trust and local leadership.' },
  { icon: '👶', en: 'Maternal & Child Health', es: 'Salud Materno-Infantil', desc: 'Prenatal visits, safe delivery support, immunizations, and child nutrition programming.' },
  { icon: '🦷', en: 'Dental Outreach', es: 'Atención Dental', desc: 'Oral health screenings, extractions, cleanings, and preventive education in school communities.' },
  { icon: '📚', en: 'Health Education', es: 'Educación en Salud', desc: 'Community workshops on hygiene, nutrition, disease prevention, and health-seeking behavior.' },
  { icon: '📦', en: 'Supplies & Equipment', es: 'Insumos y Equipos', desc: 'Procurement and delivery of essential medical supplies, medications, and diagnostic equipment.' },
];
export default function GuatemalaPage() {
  const [showEs, setShowEs] = useState(false);
  const guatemalaOpps = opportunities.filter(o => o.country === 'Guatemala');
  return (
    <main>
      <PageMeta
        title="Guatemala Medical Programs"
        description="Healthcare volunteer opportunities in Guatemala. Medical missions, dental outreach, and public health education in Alta Verapaz and beyond."
        canonical="/guatemala"
      />
      {/* Bilingual Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-brand-navy via-[#1e4d3a] to-brand-teal text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-blue rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Language toggle for this page */}
          <div className="flex justify-end mb-8">
            <div className="inline-flex rounded-xl border border-white/30 overflow-hidden">
              <button
                onClick={() => setShowEs(false)}
                className={`px-5 py-2 text-sm font-semibold transition-colors ${!showEs ? 'bg-white text-brand-navy' : 'text-white/70 hover:text-white'}`}
              >
                English
              </button>
              <button
                onClick={() => setShowEs(true)}
                className={`px-5 py-2 text-sm font-semibold transition-colors ${showEs ? 'bg-white text-brand-navy' : 'text-white/70 hover:text-white'}`}
              >
                Español
              </button>
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 px-4 py-1.5 rounded-full mb-6 text-sm font-semibold">
                🇬🇹 Guatemala Chapter — Active Program
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
                {showEs ? 'Apoyando el acceso a la salud en Guatemala' : 'Supporting Healthcare Access in Guatemala'}
              </h1>
              <p className="text-white/75 text-lg leading-relaxed mb-8">
                {showEs
                  ? 'HealthCare Volunteer Guatemala conecta profesionales de salud, estudiantes, donantes y organizaciones locales para apoyar jornadas médicas, educación en salud y acceso a atención básica en comunidades rurales e indígenas.'
                  : 'HealthCare Volunteer Guatemala connects medical volunteers, donors, supplies, and partner organizations to support underserved rural and Indigenous communities through medical missions, public health education, and expanded healthcare access.'}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/volunteer" className="bg-brand-gold hover:bg-amber-500 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-lg">
                  {showEs ? 'Ser Voluntario en Guatemala' : 'Volunteer in Guatemala'}
                </Link>
                <Link to="/donate" className="bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold px-6 py-3 rounded-xl transition-all">
                  {showEs ? 'Donar a Programas de Guatemala' : 'Donate to Guatemala Programs'}
                </Link>
                <Link to="/organizations" className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all">
                  {showEs ? 'Solicitar información' : 'Partner in Guatemala'}
                </Link>
              </div>
            </div>
            {/* Stats panel */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8">
              <div className="text-center text-white/60 text-sm mb-6 font-medium">
                🗺️ Guatemala Program at a Glance
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { v: '1,240+', l: showEs ? 'Voluntarios' : 'Volunteers' },
                  { v: '18,000+', l: showEs ? 'Pacientes' : 'Patients' },
                  { v: '42', l: showEs ? 'Organizaciones' : 'Partners' },
                  { v: '4', l: showEs ? 'Regiones' : 'Regions' },
                ].map(s => (
                  <div key={s.l} className="bg-white/10 rounded-xl p-4 text-center">
                    <div className="font-display font-bold text-2xl text-white">{s.v}</div>
                    <div className="text-white/60 text-xs mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Program Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading mb-2">
              {showEs ? 'Áreas de Programa' : 'Program Areas'}
            </h2>
            <p className="section-sub">
              {showEs
                ? 'Nuestros programas en Guatemala abordan necesidades de salud críticas con respeto cultural y asociación local.'
                : 'Our Guatemala programs address critical health needs with cultural respect and local partnership.'}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programAreas.map(p => (
              <div key={p.en} className="card p-6 hover:-translate-y-1 transition-transform duration-300">
                <div className="text-3xl mb-4">{p.icon}</div>
                <h3 className="font-display font-bold text-brand-navy text-lg mb-1">{showEs ? p.es : p.en}</h3>
                {showEs && <p className="text-brand-teal text-xs font-medium mb-2">{p.en}</p>}
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Regions */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading mb-2">
              {showEs ? 'Regiones de Servicio' : 'Regions We Serve'}
            </h2>
            <p className="section-sub">
              {showEs
                ? 'Trabajamos con comunidades rurales e indígenas en todo el país.'
                : 'We work with rural and Indigenous communities across Guatemala.'}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {regions.map(r => (
              <div key={r.name} className="card p-7 hover:border-brand-teal/30 hover:border-2 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{r.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-brand-navy text-xl mb-1">
                      {showEs ? r.nameEs : r.name}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      {showEs ? r.descEs : r.desc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {r.programs.map(prog => (
                        <span key={prog} className="badge bg-teal-50 text-brand-teal border border-teal-200 text-xs">{prog}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Current opportunities */}
      {guatemalaOpps.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="section-heading mb-2">
                {showEs ? 'Oportunidades Actuales en Guatemala' : 'Current Guatemala Opportunities'}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {guatemalaOpps.map(opp => (
                <div key={opp.id} className="card p-6 hover:-translate-y-1 transition-transform duration-300">
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <h3 className="font-display font-bold text-brand-navy text-lg">{opp.title}</h3>
                    <span className="badge-verified flex-shrink-0 text-xs">✓ Verified</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">📍 {opp.location}</p>
                  <p className="text-sm text-gray-500 mb-4">📅 {opp.dates}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {opp.roles.slice(0, 3).map(r => (
                      <span key={r} className="badge bg-gray-50 text-gray-600 border border-gray-200 text-xs">{r}</span>
                    ))}
                  </div>
                  <Link to="/opportunities" className="btn-primary text-sm w-full justify-center">
                    {showEs ? 'Aplicar Ahora' : 'Apply Now'}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {/* Cultural note */}
      <section className="py-16 bg-gradient-to-br from-green-50 to-teal-50 border-y border-teal-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-4xl mb-4">🤝</div>
          <h3 className="font-display font-bold text-brand-navy text-2xl mb-4">
            {showEs ? 'Asociación con Dignidad y Respeto' : 'Partnership Built on Dignity and Respect'}
          </h3>
          <p className="text-gray-600 text-lg leading-relaxed">
            {showEs
              ? 'HealthCare Volunteer Guatemala trabaja en estrecha colaboración con líderes comunitarios, promotores de salud locales y organizaciones indígenas. Nuestro enfoque prioriza la dignidad, el consentimiento, la autodeterminación cultural y el fortalecimiento de la capacidad local, no solo la prestación de servicios a corto plazo.'
              : 'HealthCare Volunteer Guatemala works in close partnership with community leaders, local health promoters, and Indigenous organizations. Our approach prioritizes dignity, consent, cultural self-determination, and local capacity building — not just short-term service delivery.'}
          </p>
        </div>
      </section>
      <CTASection
        title={showEs ? '¿Listo para Marcar la Diferencia?' : 'Ready to Make a Difference in Guatemala?'}
        subtitle={showEs
          ? 'Únase a nuestra red de voluntarios de salud y donantes comprometidos con Guatemala.'
          : 'Join our network of healthcare volunteers and donors committed to Guatemala.'}
        primaryLabel={showEs ? 'Ser Voluntario' : 'Volunteer in Guatemala'}
        primaryPath="/volunteer"
        secondaryLabel={showEs ? 'Donar Ahora' : 'Donate Now'}
        secondaryPath="/donate"
        tertiaryLabel={showEs ? 'Asociarse con Nosotros' : 'Partner With Us'}
        tertiaryPath="/organizations"
      />
      <NewsletterForm />
    </main>
  );
}