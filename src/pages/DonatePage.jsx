import { useState, useId } from 'react';
import PageMeta       from '../components/seo/PageMeta';
import PageHero       from '../components/layout/PageHero';
import CTASection     from '../components/ui/CTASection';
import { useLang }    from '../hooks/useLang';
import { useForm, validators as v } from '../hooks/useForm';

// ── Helpers ──────────────────────────────────────────────────
function FieldError({ error, id }) {
  if (!error) return null;
  return (
    <p id={id} role="alert" aria-live="polite" className="text-xs text-coral mt-1.5 flex items-center gap-1">
      <span aria-hidden="true">⚠</span> {error}
    </p>
  );
}

function fieldStyle(hasError) {
  return {
    border: `1px solid ${hasError ? '#D44035' : 'rgba(41,171,226,0.22)'}`,
    background: 'white',
  };
}

const PRESET_AMOUNTS = [25, 50, 100, 250, 500, 1000];
const STEPS = ['Amount', 'Your Info', 'Payment', 'Confirm'];

// ── Donation form (3-step) ────────────────────────────────────
function DonationForm() {
  const { tx } = useLang();
  const d            = tx.donate;
  const formId       = useId();

  const [step,      setStep     ] = useState(0); // 0=amount 1=info 2=payment 3=success
  const [giftType,  setGiftType ] = useState('oneTime');
  const [preset,    setPreset   ] = useState(50);
  const [submitted, setSubmitted] = useState(false);

  // ── Step 1: Amount ──────────────────────────────
  const amountForm = useForm(
    { custom: '', designation: '', honoree: '' },
    {
      custom: (val) => {
        if (!val) return null; // preset chosen
        const n = Number(val);
        if (isNaN(n) || n < 1 || n > 50000) return d.customAmount || tx.validation.customAmount;
        return null;
      },
    }
  );

  // ── Step 2: Personal info ───────────────────────
  const infoForm = useForm(
    { name: '', email: '', phone: '', anonymous: false, newsletter: true },
    {
      name:  v.compose(v.required(tx.validation.required), v.minLength(2)),
      email: v.compose(v.required(tx.validation.required), v.email(tx.validation.email)),
      phone: v.phone(tx.validation.phone),
    }
  );

  const effectiveAmount = amountForm.values.custom
    ? Number(amountForm.values.custom)
    : preset;

  function nextStep() {
    if (step === 0) {
      if (amountForm.values.custom && !amountForm.validateAll()) return;
      setStep(1);
    } else if (step === 1) {
      if (!infoForm.validateAll()) return;
      setStep(2);
    } else if (step === 2) {
      setStep(3);
      setSubmitted(true);
    }
  }

  function prevStep() { if (step > 0) setStep(s => s - 1); }

  // ── Success ─────────────────────────────────────
  if (submitted && step === 3) {
    return (
      <div className="max-w-lg mx-auto text-center py-16 px-6">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-6 text-mint"
          style={{ background: 'rgba(41,171,226,0.10)', border: '1px solid rgba(41,171,226,0.25)' }}
          aria-hidden="true"
        >✓</div>
        <h2 className="font-display text-3xl text-brand-text mb-3">{d.successTitle}</h2>
        <p className="text-brand-muted mb-8" style={{ fontWeight: 300 }}>{d.successMsg}</p>
        <button
          onClick={() => { setStep(0); setSubmitted(false); amountForm.reset(); infoForm.reset(); }}
          className="btn-outline"
        >
          {d.giveAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-12">
      {/* ── Progress bar ── */}
      <nav aria-label="Donation steps" className="mb-10">
        <ol className="flex items-center gap-2">
          {STEPS.slice(0, 3).map((label, i) => {
            const done    = i < step;
            const current = i === step;
            return (
              <li key={label} className="flex items-center gap-2 flex-1">
                <div className="flex items-center gap-2">
                  <div
                    className={[
                      'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0',
                      done    ? 'bg-mint text-white' :
                      current ? 'bg-mint text-white' : 'bg-white text-brand-muted',
                    ].join(' ')}
                    style={{ border: done || current ? '2px solid #29ABE2' : '2px solid rgba(41,171,226,0.22)' }}
                    aria-current={current ? 'step' : undefined}
                  >
                    {done ? '✓' : i + 1}
                  </div>
                  <span className={`text-xs font-medium hidden sm:block ${current ? 'text-mint' : done ? 'text-brand-muted' : 'text-brand-muted/50'}`}>
                    {label}
                  </span>
                </div>
                {i < 2 && (
                  <div className="flex-1 h-px mx-2" style={{ background: done ? '#29ABE2' : 'rgba(41,171,226,0.22)' }} aria-hidden="true" />
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      {/* ── Step 0: Amount ─────────────────────────── */}
      {step === 0 && (
        <section aria-label="Choose gift amount">
          {/* Gift type toggle */}
          <div
            className="inline-flex rounded-full p-1 mb-8"
            role="group"
            aria-label="Gift frequency"
            style={{ background: 'rgba(41,171,226,0.09)', border: '1px solid rgba(41,171,226,0.18)' }}
          >
            {[['oneTime', d.oneTime], ['monthly', d.monthly]].map(([val, label]) => (
              <button
                key={val}
                onClick={() => setGiftType(val)}
                aria-pressed={giftType === val}
                className={[
                  'px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200',
                  giftType === val
                    ? 'bg-mint text-white shadow-sm'
                    : 'text-brand-muted hover:text-navy',
                ].join(' ')}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Preset amounts */}
          <fieldset>
            <legend className="text-xs font-bold uppercase text-brand-muted tracking-widest mb-4" style={{ letterSpacing: '0.14em' }}>
              {d.giftAmount}
            </legend>
            <div className="grid grid-cols-3 gap-3 mb-4" role="group" aria-label="Select gift amount">
              {PRESET_AMOUNTS.map(amt => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => { setPreset(amt); amountForm.setValue('custom', ''); }}
                  aria-pressed={preset === amt && !amountForm.values.custom}
                  className={[
                    'py-3.5 rounded-xl font-bold text-sm transition-all duration-200',
                    preset === amt && !amountForm.values.custom
                      ? 'bg-mint text-white shadow-mint-md'
                      : 'bg-white text-brand-text hover:border-mint/50',
                  ].join(' ')}
                  style={{
                    border: preset === amt && !amountForm.values.custom
                      ? '2px solid #29ABE2'
                      : '1px solid rgba(41,171,226,0.22)',
                  }}
                >
                  ${amt.toLocaleString()}
                </button>
              ))}
            </div>

            {/* Custom amount */}
            <div className="mb-6">
              <label htmlFor={`${formId}-custom`} className="text-xs font-semibold text-brand-muted uppercase tracking-widest mb-2 block" style={{ letterSpacing: '0.12em' }}>
                {d.customAmount}
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-muted font-semibold" aria-hidden="true">$</span>
                <input
                  id={`${formId}-custom`}
                  name="custom"
                  type="number"
                  min="1" max="50000"
                  placeholder="Other amount"
                  value={amountForm.values.custom}
                  onChange={(e) => { amountForm.handleChange(e); setPreset(null); }}
                  onBlur={amountForm.handleBlur}
                  aria-invalid={amountForm.touched.custom && !!amountForm.errors.custom}
                  aria-describedby={amountForm.errors.custom ? `${formId}-custom-error` : undefined}
                  className="w-full pl-8 pr-4 py-3 rounded-xl text-sm text-brand-text outline-none transition-all duration-200"
                  style={fieldStyle(amountForm.touched.custom && amountForm.errors.custom)}
                />
              </div>
              <FieldError error={amountForm.touched.custom && amountForm.errors.custom} id={`${formId}-custom-error`} />
            </div>
          </fieldset>

          {/* Designation */}
          <div className="mb-4">
            <label htmlFor={`${formId}-desig`} className="text-xs font-semibold text-brand-muted uppercase tracking-widest mb-2 block" style={{ letterSpacing: '0.12em' }}>
              {d.designation}
            </label>
            <select
              id={`${formId}-desig`}
              name="designation"
              value={amountForm.values.designation}
              onChange={amountForm.handleChange}
              className="w-full px-4 py-3 rounded-xl text-sm text-brand-text outline-none appearance-none"
              style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white' }}
            >
              <option value="">— Select designation —</option>
              {d.designations.map(des => <option key={des} value={des}>{des}</option>)}
            </select>
          </div>

          {/* Honoree */}
          <div className="mb-8">
            <label htmlFor={`${formId}-honoree`} className="text-xs font-semibold text-brand-muted uppercase tracking-widest mb-2 block" style={{ letterSpacing: '0.12em' }}>
              {d.honoree}
            </label>
            <input
              id={`${formId}-honoree`}
              name="honoree"
              type="text"
              placeholder="e.g. Dr. Jane Smith"
              value={amountForm.values.honoree}
              onChange={amountForm.handleChange}
              className="w-full px-4 py-3 rounded-xl text-sm text-brand-text placeholder-brand-muted/50 outline-none transition-all duration-200"
              style={fieldStyle(false)}
            />
          </div>

          {/* Amount summary */}
          <div
            className="rounded-xl p-4 mb-6 flex items-center justify-between"
            style={{ background: 'rgba(41,171,226,0.06)', border: '1px solid rgba(41,171,226,0.18)' }}
            aria-live="polite"
            aria-label={`Selected gift amount: $${effectiveAmount}`}
          >
            <span className="text-sm text-brand-muted">{giftType === 'monthly' ? 'Monthly gift' : 'One-time gift'}</span>
            <span className="font-accent text-3xl text-mint tracking-wide">${effectiveAmount.toLocaleString()}</span>
          </div>

          <button type="button" onClick={nextStep} className="btn-primary w-full justify-center">
            Continue → {tx.common.next}
          </button>
        </section>
      )}

      {/* ── Step 1: Personal info ───────────────────── */}
      {step === 1 && (
        <section aria-label="Your information">
          <h2 className="font-display text-2xl text-brand-text mb-6" style={{ letterSpacing: '-0.02em' }}>{d.personalInfo}</h2>

          <div className="space-y-4 mb-6">
            {/* Full name */}
            <div>
              <label htmlFor={`${formId}-name`} className="block text-sm font-semibold text-brand-text mb-1.5">
                {d.fullName} <span className="text-coral" aria-label="required">*</span>
              </label>
              <input
                id={`${formId}-name`} name="name" type="text"
                autoComplete="name" aria-required="true"
                aria-invalid={infoForm.touched.name && !!infoForm.errors.name}
                aria-describedby={infoForm.errors.name ? `${formId}-name-error` : undefined}
                value={infoForm.values.name}
                onChange={infoForm.handleChange} onBlur={infoForm.handleBlur}
                placeholder="Jane Smith"
                className="w-full px-4 py-3 rounded-xl text-sm text-brand-text placeholder-brand-muted/50 outline-none transition-all duration-200"
                style={fieldStyle(infoForm.touched.name && infoForm.errors.name)}
              />
              <FieldError error={infoForm.touched.name && infoForm.errors.name} id={`${formId}-name-error`} />
            </div>

            {/* Email */}
            <div>
              <label htmlFor={`${formId}-email`} className="block text-sm font-semibold text-brand-text mb-1.5">
                {d.email} <span className="text-coral" aria-label="required">*</span>
              </label>
              <input
                id={`${formId}-email`} name="email" type="email"
                autoComplete="email" aria-required="true"
                aria-invalid={infoForm.touched.email && !!infoForm.errors.email}
                aria-describedby={infoForm.errors.email ? `${formId}-email-error` : undefined}
                value={infoForm.values.email}
                onChange={infoForm.handleChange} onBlur={infoForm.handleBlur}
                placeholder="jane@example.com"
                className="w-full px-4 py-3 rounded-xl text-sm text-brand-text placeholder-brand-muted/50 outline-none transition-all duration-200"
                style={fieldStyle(infoForm.touched.email && infoForm.errors.email)}
              />
              <FieldError error={infoForm.touched.email && infoForm.errors.email} id={`${formId}-email-error`} />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor={`${formId}-phone`} className="block text-sm font-semibold text-brand-text mb-1.5">
                {d.phone}
              </label>
              <input
                id={`${formId}-phone`} name="phone" type="tel"
                autoComplete="tel"
                aria-invalid={infoForm.touched.phone && !!infoForm.errors.phone}
                aria-describedby={infoForm.errors.phone ? `${formId}-phone-error` : undefined}
                value={infoForm.values.phone}
                onChange={infoForm.handleChange} onBlur={infoForm.handleBlur}
                placeholder="+1 (555) 000-0000"
                className="w-full px-4 py-3 rounded-xl text-sm text-brand-text placeholder-brand-muted/50 outline-none transition-all duration-200"
                style={fieldStyle(infoForm.touched.phone && infoForm.errors.phone)}
              />
              <FieldError error={infoForm.touched.phone && infoForm.errors.phone} id={`${formId}-phone-error`} />
            </div>

            {/* Checkboxes */}
            <div className="space-y-3 pt-2">
              {[
                { name: 'anonymous',  label: d.anonymous  },
                { name: 'newsletter', label: d.newsletter },
              ].map(({ name, label }) => (
                <label key={name} className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox" name={name}
                    checked={infoForm.values[name]}
                    onChange={infoForm.handleChange}
                    className="mt-0.5 w-4 h-4 accent-mint rounded"
                  />
                  <span className="text-sm text-brand-muted group-hover:text-brand-text transition-colors">{label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div
            className="rounded-xl p-4 mb-6 flex items-center justify-between"
            style={{ background: 'rgba(41,171,226,0.06)', border: '1px solid rgba(41,171,226,0.18)' }}
          >
            <span className="text-sm text-brand-muted">{giftType === 'monthly' ? 'Monthly gift' : 'One-time gift'}</span>
            <span className="font-accent text-3xl text-mint tracking-wide">${effectiveAmount.toLocaleString()}</span>
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={prevStep} className="btn-outline flex-1 justify-center">← {tx.common.back}</button>
            <button type="button" onClick={nextStep} className="btn-primary flex-1 justify-center">{tx.common.next} →</button>
          </div>
        </section>
      )}

      {/* ── Step 2: Payment placeholder ─────────────── */}
      {step === 2 && !submitted && (
        <section aria-label="Payment information">
          <h2 className="font-display text-2xl text-brand-text mb-2" style={{ letterSpacing: '-0.02em' }}>{d.paymentInfo}</h2>
          <p className="text-sm text-brand-muted mb-8 flex items-center gap-2">
            <span aria-hidden="true">🔒</span> {d.payNote}
          </p>

          {/* Payment placeholder */}
          <div
            className="rounded-xl p-8 mb-6 text-center"
            style={{ border: '2px dashed rgba(41,171,226,0.25)', background: 'rgba(41,171,226,0.03)' }}
            role="region"
            aria-label="Payment form placeholder"
          >
            <div className="text-4xl mb-3" aria-hidden="true">💳</div>
            <p className="text-sm font-semibold text-brand-text mb-1">Stripe Payment Form</p>
            <p className="text-xs text-brand-muted" style={{ fontWeight: 300 }}>
              TODO: Mount <code className="text-mint">{'<CardElement />'}</code> from{' '}
              <code className="text-mint">@stripe/react-stripe-js</code> here.<br />
              Hook into <code className="text-mint">stripe.confirmCardPayment()</code> on submit.
            </p>
          </div>

          {/* Order summary */}
          <div className="rounded-xl overflow-hidden mb-6" style={{ border: '1px solid rgba(41,171,226,0.18)' }}>
            <div className="px-5 py-3" style={{ background: 'rgba(41,171,226,0.06)', borderBottom: '1px solid rgba(41,171,226,0.12)' }}>
              <h3 className="text-xs font-bold uppercase text-brand-muted tracking-widest" style={{ letterSpacing: '0.14em' }}>Order Summary</h3>
            </div>
            <div className="px-5 py-4 space-y-2">
              <Row label={giftType === 'monthly' ? 'Monthly Gift' : 'One-Time Gift'} value={`$${effectiveAmount.toLocaleString()}`} />
              {amountForm.values.designation && <Row label="Designation" value={amountForm.values.designation} />}
              {amountForm.values.honoree     && <Row label="In honor of"  value={amountForm.values.honoree} />}
              {!infoForm.values.anonymous    && <Row label="Donor"        value={infoForm.values.name || '—'} />}
              <div className="pt-2 mt-2 flex justify-between" style={{ borderTop: '1px solid rgba(41,171,226,0.14)' }}>
                <span className="font-bold text-brand-text text-sm">Total Today</span>
                <span className="font-accent text-2xl text-mint tracking-wide">${effectiveAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button type="button" onClick={prevStep} className="btn-outline flex-1 justify-center">← {tx.common.back}</button>
            <button type="button" onClick={nextStep} className="btn-primary flex-1 justify-center">
              {d.confirm} ${effectiveAmount.toLocaleString()}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-brand-muted">{label}</span>
      <span className="text-brand-text font-medium">{value}</span>
    </div>
  );
}

// ── Impact cards ───────────────────────────────────────────────
const IMPACT = [
  { amount: '$25',   impact: 'Provides basic medical supplies for one patient visit',           icon: '💊' },
  { amount: '$50',   impact: 'Covers transport for a volunteer to a rural clinic',              icon: '🚌' },
  { amount: '$100',  impact: 'Funds one day of dental care for underserved families',           icon: '🦷' },
  { amount: '$250',  impact: 'Supports a week-long medical mission for a volunteer team',       icon: '🏥' },
  { amount: '$500',  impact: 'Sponsors a medical student for a full public health rotation',    icon: '👩‍⚕️' },
  { amount: '$1,000','impact': 'Provides comprehensive care for an entire rural community',     icon: '🌍' },
];

const GIVING_METHODS = [
  { title: 'Credit or Debit Card',  icon: '💳', desc: 'Secure online giving via Stripe — Visa, Mastercard, Amex, Discover accepted.' },
  { title: 'Check or Money Order',  icon: '✉️', desc: 'Mail to: HealthCare Volunteer, PO Box 1234, City, ST 00000.' },
  { title: 'PayPal or Venmo',       icon: '📱', desc: 'Send to giving@healthcarevolunteer.com via PayPal.' },
  { title: 'Employer Matching',     icon: '🤝', desc: 'Double your impact — check if your employer matches charitable donations.' },
  { title: 'Donor-Advised Fund',    icon: '📊', desc: 'Request a grant from your DAF to EIN: 00-0000000.' },
  { title: 'Stock or Crypto',       icon: '📈', desc: 'Donate appreciated assets for potential tax advantages — contact us.' },
];

const TRUST = [
  '✓ 85% of every dollar funds programs',
  '✓ 501(c)(3) — fully tax-deductible',
  '✓ Audited financial statements published annually',
  '✓ Rated 4-star by Charity Navigator',
];

// ── Page ──────────────────────────────────────────────────────
export default function DonatePage() {
  const { tx } = useLang();
  const d      = tx.donate;

  return (
    <>
      <PageMeta
        title="Donate"
        description="Support global healthcare access. Your donation connects volunteer medical professionals with underserved communities in Guatemala and beyond."
        canonical="/donate"
      />

      <PageHero
        badge="Make an Impact"
        title={d.title}
        subtitle={d.subtitle}
      />

      {/* Giving methods */}
      <section className="py-16 px-6 md:px-12 lg:px-16" aria-label="Ways to give">
        <div className="max-w-screen-xl mx-auto">
          <p className="sec-eyebrow text-center mb-3">Ways to Give</p>
          <h2 className="section-heading text-center mb-10">Every Gift Makes a Difference</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GIVING_METHODS.map(m => (
              <article key={m.title} className="card hover:shadow-mint-md" aria-label={m.title}>
                <div className="text-3xl mb-3" aria-hidden="true">{m.icon}</div>
                <h3 className="font-display text-lg text-brand-text mb-2" style={{ letterSpacing: '-0.02em' }}>{m.title}</h3>
                <p className="text-sm text-brand-muted" style={{ fontWeight: 300 }}>{m.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Impact per dollar */}
      <section className="section-gradient py-16 px-6 md:px-12 lg:px-16" aria-label="Gift impact">
        <div className="max-w-screen-xl mx-auto">
          <p className="sec-eyebrow text-center mb-3">Your Gift Goes Far</p>
          <h2 className="section-heading text-center mb-10">What Your Donation Does</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {IMPACT.map(item => (
              <article
                key={item.amount}
                className="bg-white rounded-xl3 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-mint-md"
                style={{ border: '1px solid rgba(41,171,226,0.16)' }}
                aria-label={`${item.amount} gift: ${item.impact}`}
              >
                <div className="text-3xl mb-3" aria-hidden="true">{item.icon}</div>
                <div className="font-accent text-3xl text-mint mb-2">{item.amount}</div>
                <p className="text-sm text-brand-muted" style={{ fontWeight: 300, lineHeight: 1.65 }}>{item.impact}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Donation form */}
      <section aria-label="Make a donation">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
            {/* Form */}
            <div className="lg:col-span-3">
              <DonationForm />
            </div>

            {/* Trust sidebar */}
            <aside
              className="lg:col-span-2 px-6 md:px-10 py-12 flex flex-col gap-8"
              style={{ background: '#EFF8FD', borderLeft: '1px solid rgba(41,171,226,0.16)' }}
              aria-label="Trust and transparency"
            >
              <div>
                <p className="sec-eyebrow mb-4">Trust & Transparency</p>
                <ul className="space-y-3">
                  {TRUST.map(t => (
                    <li key={t} className="text-sm text-brand-text flex items-start gap-2">
                      <span className="text-mint flex-shrink-0" aria-hidden="true">✓</span>
                      <span>{t.replace('✓ ', '')}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="sec-eyebrow mb-4">How We Use Funds</p>
                {[
                  { pct: 85, label: 'Programs & Services', color: '#29ABE2' },
                  { pct: 10, label: 'Administration',      color: '#3C3C64' },
                  { pct: 5,  label: 'Fundraising',         color: '#D4820A' },
                ].map(b => (
                  <div key={b.label} className="mb-3">
                    <div className="flex justify-between text-xs font-semibold text-brand-muted mb-1">
                      <span>{b.label}</span>
                      <span style={{ color: b.color }}>{b.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full" style={{ background: 'rgba(41,171,226,0.15)' }}>
                      <div className="h-full rounded-full" style={{ width: `${b.pct}%`, background: b.color }} role="presentation" />
                    </div>
                  </div>
                ))}
                <p className="text-xs text-brand-muted mt-3" style={{ fontWeight: 300 }}>
                  EIN: 00-0000000 · 501(c)(3) tax-exempt nonprofit
                </p>
              </div>

              <div>
                <p className="sec-eyebrow mb-4">Questions?</p>
                <p className="text-sm text-brand-muted mb-3" style={{ fontWeight: 300 }}>
                  Contact our donor relations team.
                </p>
                <a href="mailto:giving@healthcarevolunteer.com" className="text-sm font-semibold text-mint hover:underline">
                  giving@healthcarevolunteer.com
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Volunteer Your Skills"
        title="Can't donate? Give your time."
        subtitle="Healthcare professionals and students make a direct impact through our volunteer programs."
        primary={{ label: 'Become a Volunteer', href: '/volunteer' }}
        secondary={{ label: 'Learn About Impact', href: '/impact' }}
        variant="dark"
      />
    </>
  );
}
