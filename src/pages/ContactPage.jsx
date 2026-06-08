import PageMeta       from '../components/seo/PageMeta';
import PageHero       from '../components/layout/PageHero';
import CTASection     from '../components/ui/CTASection';
import { useLang }    from '../hooks/useLang';
import { useForm, validators as v } from '../hooks/useForm';
import { useState, useId } from 'react';

const INQUIRY_TYPES = [
  { value: '',             label: '— Select inquiry type —',        route: null },
  { value: 'volunteer',   label: 'Volunteer Questions',             route: 'Volunteer coordination team responds within 2 business days.' },
  { value: 'donor',       label: 'Donation Questions',              route: 'Development team responds within 1 business day.' },
  { value: 'organization',label: 'Organization Partnership',        route: 'Partnerships team responds within 3 business days.' },
  { value: 'patient',     label: 'Patient / Family Assistance',     route: 'Patient support team responds within 1 business day. For emergencies, call your local health authority.' },
  { value: 'media',       label: 'Media & Press',                   route: 'Communications team responds within 2 business days.' },
  { value: 'general',     label: 'General Inquiry',                 route: 'Our team responds within 2 business days.' },
  { value: 'tech',        label: 'Technical Support',               route: 'Technical team responds within 1–3 business days.' },
];

function FieldError({ error, id }) {
  if (!error) return null;
  return (
    <p id={id} role="alert" aria-live="polite" className="text-xs text-coral mt-1.5 flex items-center gap-1">
      <span aria-hidden="true">⚠</span> {error}
    </p>
  );
}

function fieldStyle(hasError) {
  return { border: `1px solid ${hasError ? '#D44035' : 'rgba(41,171,226,0.22)'}`, background: 'white' };
}

function ContactForm() {
  const { tx }     = useLang();
  const c          = tx.contact;
  const formId     = useId();
  const [submitted, setSubmitted] = useState(false);

  const { values, errors, touched, handleChange, handleBlur, validateAll, isSubmitting, setIsSubmitting } = useForm(
    { name: '', email: '', phone: '', type: '', country: '', language: '', message: '' },
    {
      name:    v.compose(v.required(tx.validation.required), v.minLength(2)),
      email:   v.compose(v.required(tx.validation.required), v.email(tx.validation.email)),
      phone:   v.phone(tx.validation.phone),
      type:    v.required('Please select an inquiry type.'),
      message: v.compose(v.required(tx.validation.required), v.minLength(10, 'Please write at least 10 characters.')),
    }
  );

  const routeHint = INQUIRY_TYPES.find(t => t.value === values.type)?.route;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateAll()) {
      // Move focus to first error
      const firstErr = document.querySelector('[aria-invalid="true"]');
      firstErr?.focus();
      return;
    }
    setIsSubmitting(true);
    // TODO: Connect to CRM / email routing backend
    await new Promise(r => setTimeout(r, 700));
    setIsSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center py-16 px-6">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-5 text-mint"
             style={{ background: 'rgba(41,171,226,0.10)', border: '1px solid rgba(41,171,226,0.25)' }} aria-hidden="true">✓</div>
        <h2 className="font-display text-2xl text-brand-text mb-2">{c.successTitle}</h2>
        <p className="text-brand-muted" style={{ fontWeight: 300 }}>{c.successMsg}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form" className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label htmlFor={`${formId}-name`} className="block text-sm font-semibold text-brand-text mb-1.5">
            {c.name} <span className="text-coral" aria-label="required">*</span>
          </label>
          <input id={`${formId}-name`} name="name" type="text"
            autoComplete="name" aria-required="true"
            aria-invalid={touched.name && !!errors.name}
            aria-describedby={errors.name ? `${formId}-name-error` : undefined}
            value={values.name} onChange={handleChange} onBlur={handleBlur}
            placeholder="Jane Smith"
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
            style={fieldStyle(touched.name && errors.name)}
          />
          <FieldError error={touched.name && errors.name} id={`${formId}-name-error`} />
        </div>

        {/* Email */}
        <div>
          <label htmlFor={`${formId}-email`} className="block text-sm font-semibold text-brand-text mb-1.5">
            {c.email} <span className="text-coral" aria-label="required">*</span>
          </label>
          <input id={`${formId}-email`} name="email" type="email"
            autoComplete="email" aria-required="true"
            aria-invalid={touched.email && !!errors.email}
            aria-describedby={errors.email ? `${formId}-email-error` : undefined}
            value={values.email} onChange={handleChange} onBlur={handleBlur}
            placeholder="jane@example.com"
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
            style={fieldStyle(touched.email && errors.email)}
          />
          <FieldError error={touched.email && errors.email} id={`${formId}-email-error`} />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label htmlFor={`${formId}-phone`} className="block text-sm font-semibold text-brand-text mb-1.5">{c.phone}</label>
        <input id={`${formId}-phone`} name="phone" type="tel"
          autoComplete="tel"
          aria-invalid={touched.phone && !!errors.phone}
          aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
          value={values.phone} onChange={handleChange} onBlur={handleBlur}
          placeholder="+1 (555) 000-0000"
          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
          style={fieldStyle(touched.phone && errors.phone)}
        />
        <FieldError error={touched.phone && errors.phone} id={`${formId}-phone-error`} />
      </div>

      {/* Inquiry type */}
      <div>
        <label htmlFor={`${formId}-type`} className="block text-sm font-semibold text-brand-text mb-1.5">
          {c.type} <span className="text-coral" aria-label="required">*</span>
        </label>
        <select id={`${formId}-type`} name="type"
          aria-required="true"
          aria-invalid={touched.type && !!errors.type}
          aria-describedby={`${formId}-type-hint${errors.type ? ` ${formId}-type-error` : ''}`}
          value={values.type} onChange={handleChange} onBlur={handleBlur}
          className="w-full px-4 py-3 rounded-xl text-sm outline-none appearance-none"
          style={fieldStyle(touched.type && errors.type)}
        >
          {INQUIRY_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <FieldError error={touched.type && errors.type} id={`${formId}-type-error`} />
        {routeHint && (
          <p id={`${formId}-type-hint`} className="text-xs text-mint mt-1.5 flex items-center gap-1.5" aria-live="polite">
            <span aria-hidden="true">→</span> {routeHint}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Country */}
        <div>
          <label htmlFor={`${formId}-country`} className="block text-sm font-semibold text-brand-text mb-1.5">{c.country}</label>
          <input id={`${formId}-country`} name="country" type="text"
            autoComplete="country-name"
            value={values.country} onChange={handleChange}
            placeholder="United States"
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
            style={fieldStyle(false)}
          />
        </div>

        {/* Preferred language */}
        <div>
          <label htmlFor={`${formId}-language`} className="block text-sm font-semibold text-brand-text mb-1.5">{c.language}</label>
          <select id={`${formId}-language`} name="language"
            value={values.language} onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl text-sm outline-none appearance-none"
            style={fieldStyle(false)}
          >
            <option value="">No preference</option>
            <option value="en">English</option>
            <option value="es">Español</option>
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor={`${formId}-message`} className="block text-sm font-semibold text-brand-text mb-1.5">
          {c.message} <span className="text-coral" aria-label="required">*</span>
        </label>
        <textarea id={`${formId}-message`} name="message"
          rows={5} aria-required="true"
          aria-invalid={touched.message && !!errors.message}
          aria-describedby={errors.message ? `${formId}-message-error` : undefined}
          value={values.message} onChange={handleChange} onBlur={handleBlur}
          placeholder="Tell us how we can help…"
          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 resize-y"
          style={fieldStyle(touched.message && errors.message)}
        />
        <FieldError error={touched.message && errors.message} id={`${formId}-message-error`} />
      </div>

      <button type="submit" disabled={isSubmitting}
        className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
        aria-disabled={isSubmitting}>
        {isSubmitting ? tx.common.loading : c.send}
      </button>
    </form>
  );
}

const CONTACT_INFO = [
  { icon: '📧', label: 'General Inquiries',    value: 'info@healthcarevolunteer.com',      href: 'mailto:info@healthcarevolunteer.com' },
  { icon: '💙', label: 'Volunteer Support',     value: 'volunteer@healthcarevolunteer.com', href: 'mailto:volunteer@healthcarevolunteer.com' },
  { icon: '🤝', label: 'Organization Partners', value: 'orgs@healthcarevolunteer.com',      href: 'mailto:orgs@healthcarevolunteer.com' },
  { icon: '💛', label: 'Donor Relations',       value: 'giving@healthcarevolunteer.com',    href: 'mailto:giving@healthcarevolunteer.com' },
];

export default function ContactPage() {
  const { tx } = useLang();
  const c      = tx.contact;

  return (
    <>
      <PageMeta
        title="Contact"
        description="Get in touch with HealthCare Volunteer. Volunteer questions, organization partnerships, donor support, and patient assistance."
        canonical="/contact"
      />

      <PageHero
        badge="We're Here to Help"
        title={c.title}
        subtitle={c.subtitle}
      />

      <section className="py-16 px-6 md:px-12 lg:px-16" aria-label="Contact information and form">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Sidebar */}
            <aside className="lg:col-span-2 space-y-8" aria-label="Contact details">
              <div>
                <p className="sec-eyebrow mb-4">Contact Details</p>
                <ul className="space-y-4" role="list">
                  {CONTACT_INFO.map(item => (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className="text-xl mt-0.5 flex-shrink-0" aria-hidden="true">{item.icon}</span>
                      <div>
                        <p className="text-xs font-bold uppercase text-brand-muted mb-0.5" style={{ letterSpacing: '0.1em' }}>{item.label}</p>
                        <a href={item.href} className="text-sm text-mint hover:underline font-medium">{item.value}</a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl p-5" style={{ background: '#EFF8FD', border: '1px solid rgba(41,171,226,0.18)' }}>
                <p className="sec-eyebrow mb-3">Guatemala Coordination</p>
                <p className="text-sm text-brand-muted mb-2" style={{ fontWeight: 300 }}>
                  For Guatemala program inquiries, please select <strong className="text-brand-text">Organization Partnership</strong> or{' '}
                  <strong className="text-brand-text">Volunteer Questions</strong> above, or email:
                </p>
                <a href="mailto:guatemala@healthcarevolunteer.com" className="text-sm text-mint font-medium hover:underline">
                  guatemala@healthcarevolunteer.com
                </a>
                <p className="text-xs text-brand-muted mt-3" style={{ fontWeight: 300 }}>
                  Bilingual (EN/ES) support available.
                </p>
              </div>

              <div>
                <p className="sec-eyebrow mb-3">Response Times</p>
                <ul className="space-y-2">
                  {[
                    { type: 'Volunteer / Donor',  time: '1–2 business days' },
                    { type: 'Organizations',       time: '2–3 business days' },
                    { type: 'Patient Assistance',  time: '1 business day' },
                    { type: 'Technical Support',   time: '1–3 business days' },
                  ].map(r => (
                    <li key={r.type} className="flex justify-between text-sm">
                      <span className="text-brand-muted">{r.type}</span>
                      <span className="text-brand-text font-medium">{r.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            {/* Form */}
            <div className="lg:col-span-3">
              <p className="sec-eyebrow mb-4">Send a Message</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Join the Mission"
        title="Ready to make an impact?"
        subtitle="Whether you volunteer your skills, donate, or partner your organization — there's a place for you here."
        primary={{ label: 'Find Opportunities', href: '/opportunities' }}
        secondary={{ label: 'Donate Now', href: '/donate' }}
        variant="dark"
      />
    </>
  );
}
