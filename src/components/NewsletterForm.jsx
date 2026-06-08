import { useState } from 'react';

export default function NewsletterForm() {
  const [form, setForm]       = useState({ name: '', email: '', role: 'volunteer', lang: 'en' });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: Connect to email marketing API (Mailchimp, ConvertKit, etc.)
    console.log('Newsletter signup:', form);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="section-gradient py-16 px-8 md:px-16 lg:px-20">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-14 h-14 rounded-full bg-mint/10 border border-mint/25 flex items-center justify-center text-2xl mx-auto mb-5">
            ✓
          </div>
          <h3 className="font-display text-2xl text-brand-text mb-2">You're in!</h3>
          <p className="text-brand-muted text-sm" style={{ fontWeight: 300 }}>
            Watch your inbox for healthcare volunteer opportunities and impact updates.
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="section-gradient py-16 px-8 md:px-16 lg:px-20">
      <div className="max-w-xl mx-auto text-center">
        <p className="sec-eyebrow mb-3">Stay Connected</p>
        <h2 className="section-heading mb-3">Get opportunities in your inbox</h2>
        <p className="text-brand-muted mb-8" style={{ fontSize: '0.95rem', fontWeight: 300, lineHeight: 1.7 }}>
          Curated healthcare volunteer opportunities, mission updates, and impact stories — no spam, ever.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-xl text-sm text-brand-text placeholder-brand-muted/60 outline-none transition-all duration-200"
              style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white' }}
              onFocus={e => e.target.style.borderColor = 'rgba(41,171,226,0.55)'}
              onBlur={e  => e.target.style.borderColor = 'rgba(41,171,226,0.22)'}
            />
            <input
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              required
              className="w-full px-4 py-3 rounded-xl text-sm text-brand-text placeholder-brand-muted/60 outline-none transition-all duration-200"
              style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white' }}
              onFocus={e => e.target.style.borderColor = 'rgba(41,171,226,0.55)'}
              onBlur={e  => e.target.style.borderColor = 'rgba(41,171,226,0.22)'}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={form.role}
              onChange={e => setForm({ ...form, role: e.target.value })}
              className="w-full px-4 py-3 rounded-xl text-sm text-brand-text outline-none transition-all duration-200 appearance-none"
              style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white' }}
            >
              <option value="volunteer">Volunteer</option>
              <option value="donor">Donor</option>
              <option value="organization">Organization</option>
              <option value="student">Student</option>
            </select>
            <select
              value={form.lang}
              onChange={e => setForm({ ...form, lang: e.target.value })}
              className="w-full px-4 py-3 rounded-xl text-sm text-brand-text outline-none transition-all duration-200 appearance-none"
              style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white' }}
            >
              <option value="en">English updates</option>
              <option value="es">Actualizaciones en Español</option>
            </select>
          </div>

          <button type="submit" className="btn-primary w-full justify-center py-3.5">
            Subscribe — it's free
          </button>
        </form>

        <p className="text-xs text-brand-muted mt-4" style={{ opacity: 0.7 }}>
          Unsubscribe any time. We never sell your data.
        </p>
      </div>
    </section>
  );
}
