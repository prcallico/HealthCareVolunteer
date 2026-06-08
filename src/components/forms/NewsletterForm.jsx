import { useState } from 'react';
import { useLang }  from '../../hooks/useLang';
import { useForm, validators as v } from '../../hooks/useForm';

function FieldError({ error, id }) {
  if (!error) return null;
  return <p id={id} role="alert" className="text-xs text-coral mt-1.5 flex items-center gap-1">
    <span aria-hidden="true">⚠</span> {error}
  </p>;
}

export default function NewsletterForm() {
  const { tx } = useLang();
  const nl     = tx.newsletter;
  const [submitted, setSubmitted] = useState(false);

  const { values, errors, touched, handleChange, handleBlur, validateAll, isSubmitting, setIsSubmitting } = useForm(
    { name: '', email: '', role: 'Volunteer', lang: 'en' },
    {
      name:  v.compose(v.required(tx.validation.required), v.minLength(2)),
      email: v.compose(v.required(tx.validation.required), v.email(tx.validation.email)),
    }
  );

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateAll()) return;
    setIsSubmitting(true);
    // TODO: Connect to email marketing API (Mailchimp / ConvertKit / etc.)
    await new Promise(r => setTimeout(r, 600));
    setIsSubmitting(false);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <section className="section-gradient py-16 px-6 md:px-12 lg:px-16" aria-label="Newsletter subscription confirmed">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mx-auto mb-5 text-mint"
               style={{ background: 'rgba(41,171,226,0.10)', border: '1px solid rgba(41,171,226,0.25)' }}
               aria-hidden="true">✓</div>
          <h2 className="font-display text-2xl text-brand-text mb-2">{nl.successTitle}</h2>
          <p className="text-brand-muted text-sm" style={{ fontWeight: 300 }}>{nl.successMsg}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="section-gradient py-16 px-6 md:px-12 lg:px-16" aria-label="Newsletter subscription">
      <div className="max-w-xl mx-auto text-center">
        <p className="sec-eyebrow mb-3">Stay Connected</p>
        <h2 className="section-heading mb-3">{nl.title}</h2>
        <p className="text-brand-muted mb-8" style={{ fontSize: '0.95rem', fontWeight: 300, lineHeight: 1.7 }}>
          {nl.subtitle}
        </p>

        <form onSubmit={handleSubmit} noValidate aria-label="Newsletter sign-up form">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            {/* Name */}
            <div className="text-left">
              <label htmlFor="nl-name" className="sr-only">{nl.name}</label>
              <input
                id="nl-name" name="name" type="text"
                placeholder={nl.name}
                value={values.name}
                onChange={handleChange} onBlur={handleBlur}
                autoComplete="name"
                aria-required="true"
                aria-invalid={touched.name && !!errors.name}
                aria-describedby={errors.name ? 'nl-name-error' : undefined}
                className="w-full px-4 py-3 rounded-xl text-sm text-brand-text placeholder-brand-muted/60 outline-none transition-all duration-200"
                style={{ border: `1px solid ${touched.name && errors.name ? '#D44035' : 'rgba(41,171,226,0.22)'}`, background: 'white' }}
              />
              <FieldError error={touched.name && errors.name} id="nl-name-error" />
            </div>

            {/* Email */}
            <div className="text-left">
              <label htmlFor="nl-email" className="sr-only">{nl.email}</label>
              <input
                id="nl-email" name="email" type="email"
                placeholder={nl.email}
                value={values.email}
                onChange={handleChange} onBlur={handleBlur}
                autoComplete="email"
                aria-required="true"
                aria-invalid={touched.email && !!errors.email}
                aria-describedby={errors.email ? 'nl-email-error' : undefined}
                className="w-full px-4 py-3 rounded-xl text-sm text-brand-text placeholder-brand-muted/60 outline-none transition-all duration-200"
                style={{ border: `1px solid ${touched.email && errors.email ? '#D44035' : 'rgba(41,171,226,0.22)'}`, background: 'white' }}
              />
              <FieldError error={touched.email && errors.email} id="nl-email-error" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            {/* Role */}
            <div className="text-left">
              <label htmlFor="nl-role" className="sr-only">{nl.role}</label>
              <select
                id="nl-role" name="role"
                value={values.role}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl text-sm text-brand-text outline-none appearance-none"
                style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white' }}
              >
                {nl.roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            {/* Update language */}
            <div className="text-left">
              <label htmlFor="nl-lang" className="sr-only">{nl.lang}</label>
              <select
                id="nl-lang" name="lang"
                value={values.lang}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl text-sm text-brand-text outline-none appearance-none"
                style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white' }}
              >
                <option value="en">English updates</option>
                <option value="es">Actualizaciones en Español</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            aria-disabled={isSubmitting}
            className="btn-primary w-full justify-center py-3.5 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? tx.common.loading : nl.submit}
          </button>
        </form>

        <p className="text-xs text-brand-muted mt-4" style={{ opacity: 0.65 }}>{nl.privacy}</p>
      </div>
    </section>
  );
}
