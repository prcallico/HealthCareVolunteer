import { useState, useId }    from 'react';
import { Link }               from 'react-router-dom';
import PageMeta               from '../components/seo/PageMeta';
import { useLang }            from '../hooks/useLang';
import { useForm, validators as v } from '../hooks/useForm';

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

export default function LoginPage() {
  const { tx }       = useLang();
  const formId       = useId();
  const [mode,       setMode      ] = useState('login');  // 'login' | 'forgot'
  const [submitted,  setSubmitted ] = useState(false);
  const [authError,  setAuthError ] = useState('');

  const loginForm = useForm(
    { email: '', password: '' },
    {
      email:    v.compose(v.required(tx.validation.required), v.email(tx.validation.email)),
      password: v.compose(v.required(tx.validation.required), v.minLength(8, tx.validation.password)),
    }
  );

  const forgotForm = useForm(
    { email: '' },
    { email: v.compose(v.required(tx.validation.required), v.email(tx.validation.email)) }
  );

  async function handleLogin(e) {
    e.preventDefault();
    setAuthError('');
    if (!loginForm.validateAll()) return;
    loginForm.setIsSubmitting(true);
    // TODO: Integrate auth (Auth0 / Firebase / Supabase)
    await new Promise(r => setTimeout(r, 700));
    loginForm.setIsSubmitting(false);
    setAuthError('Demo: No backend connected yet. See TODO in LoginPage.jsx.');
  }

  async function handleForgot(e) {
    e.preventDefault();
    if (!forgotForm.validateAll()) return;
    forgotForm.setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 600));
    forgotForm.setIsSubmitting(false);
    setSubmitted(true);
  }

  return (
    <>
      <PageMeta
        title="Sign In"
        description="Sign in to your HealthCare Volunteer account to manage your applications, donations, and opportunities."
        canonical="/login"
      />

      <main className="min-h-[80vh] flex items-center justify-center px-4 py-16 hero-gradient">
        <div className="w-full max-w-md">
          <div
            className="bg-white rounded-xl4 p-8 md:p-10"
            style={{ boxShadow: '0 8px 40px rgba(41,171,226,0.12)', border: '1px solid rgba(41,171,226,0.16)' }}
          >
            {/* Logo */}
            <div className="text-center mb-8">
              <Link to="/" aria-label="HealthCare Volunteer home">
                <img src="/HCV_Logo.png" alt="HealthCare Volunteer" className="h-12 w-auto mx-auto object-contain mb-4"
                     onError={e => { e.target.style.display = 'none'; }} />
              </Link>
              <h1 className="font-display text-2xl text-brand-text" style={{ letterSpacing: '-0.02em' }}>
                {mode === 'login' ? 'Welcome Back' : 'Reset Password'}
              </h1>
              {mode === 'login' && (
                <p className="text-sm text-brand-muted mt-1" style={{ fontWeight: 300 }}>
                  Sign in to manage your volunteer profile
                </p>
              )}
            </div>

            {/* Global auth error */}
            {authError && (
              <div role="alert" aria-live="assertive"
                   className="rounded-xl px-4 py-3 mb-5 text-sm text-coral"
                   style={{ background: 'rgba(212,64,53,0.07)', border: '1px solid rgba(212,64,53,0.22)' }}>
                {authError}
              </div>
            )}

            {/* ── Login form ── */}
            {mode === 'login' && (
              <form onSubmit={handleLogin} noValidate aria-label="Sign in form" className="space-y-4">
                <div>
                  <label htmlFor={`${formId}-email`} className="block text-sm font-semibold text-brand-text mb-1.5">
                    Email Address <span className="text-coral" aria-label="required">*</span>
                  </label>
                  <input id={`${formId}-email`} name="email" type="email"
                    autoComplete="email" aria-required="true"
                    aria-invalid={loginForm.touched.email && !!loginForm.errors.email}
                    aria-describedby={loginForm.errors.email ? `${formId}-email-error` : undefined}
                    value={loginForm.values.email}
                    onChange={loginForm.handleChange} onBlur={loginForm.handleBlur}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={fieldStyle(loginForm.touched.email && loginForm.errors.email)}
                  />
                  <FieldError error={loginForm.touched.email && loginForm.errors.email} id={`${formId}-email-error`} />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label htmlFor={`${formId}-password`} className="text-sm font-semibold text-brand-text">
                      Password <span className="text-coral" aria-label="required">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setMode('forgot')}
                      className="text-xs text-mint hover:underline font-medium"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <input id={`${formId}-password`} name="password" type="password"
                    autoComplete="current-password" aria-required="true"
                    aria-invalid={loginForm.touched.password && !!loginForm.errors.password}
                    aria-describedby={loginForm.errors.password ? `${formId}-password-error` : undefined}
                    value={loginForm.values.password}
                    onChange={loginForm.handleChange} onBlur={loginForm.handleBlur}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={fieldStyle(loginForm.touched.password && loginForm.errors.password)}
                  />
                  <FieldError error={loginForm.touched.password && loginForm.errors.password} id={`${formId}-password-error`} />
                </div>

                <button type="submit" disabled={loginForm.isSubmitting}
                  className="btn-primary w-full justify-center mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  aria-disabled={loginForm.isSubmitting}>
                  {loginForm.isSubmitting ? tx.common.loading : 'Sign In'}
                </button>
              </form>
            )}

            {/* ── Forgot password form ── */}
            {mode === 'forgot' && !submitted && (
              <form onSubmit={handleForgot} noValidate aria-label="Password reset form" className="space-y-4">
                <p className="text-sm text-brand-muted mb-4" style={{ fontWeight: 300 }}>
                  Enter your email and we'll send you a reset link.
                </p>
                <div>
                  <label htmlFor={`${formId}-forgot-email`} className="block text-sm font-semibold text-brand-text mb-1.5">
                    Email Address <span className="text-coral" aria-label="required">*</span>
                  </label>
                  <input id={`${formId}-forgot-email`} name="email" type="email"
                    autoComplete="email" aria-required="true"
                    aria-invalid={forgotForm.touched.email && !!forgotForm.errors.email}
                    value={forgotForm.values.email}
                    onChange={forgotForm.handleChange} onBlur={forgotForm.handleBlur}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={fieldStyle(forgotForm.touched.email && forgotForm.errors.email)}
                  />
                  <FieldError error={forgotForm.touched.email && forgotForm.errors.email} id={`${formId}-forgot-email-error`} />
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setMode('login')} className="btn-outline flex-1 justify-center">← Back</button>
                  <button type="submit" disabled={forgotForm.isSubmitting}
                    className="btn-primary flex-1 justify-center disabled:opacity-60" aria-disabled={forgotForm.isSubmitting}>
                    {forgotForm.isSubmitting ? tx.common.loading : 'Send Reset Link'}
                  </button>
                </div>
              </form>
            )}

            {/* ── Forgot success ── */}
            {mode === 'forgot' && submitted && (
              <div className="text-center py-4" role="status" aria-live="polite">
                <div className="text-4xl mb-3" aria-hidden="true">📧</div>
                <h2 className="font-display text-xl text-brand-text mb-2">Check your inbox</h2>
                <p className="text-sm text-brand-muted mb-6" style={{ fontWeight: 300 }}>
                  We sent a password reset link to <strong className="text-brand-text">{forgotForm.values.email}</strong>.
                </p>
                <button onClick={() => { setMode('login'); setSubmitted(false); }} className="btn-outline text-sm">
                  Back to Sign In
                </button>
              </div>
            )}

            {/* ── Divider + register links ── */}
            {mode === 'login' && (
              <>
                <div className="flex items-center gap-3 my-6" aria-hidden="true">
                  <div className="flex-1 h-px" style={{ background: 'rgba(41,171,226,0.16)' }} />
                  <span className="text-xs text-brand-muted">New here?</span>
                  <div className="flex-1 h-px" style={{ background: 'rgba(41,171,226,0.16)' }} />
                </div>

                <nav aria-label="Create account options" className="grid grid-cols-1 gap-2">
                  {[
                    { label: 'Register as a Volunteer',    href: '/volunteer',     icon: '👩‍⚕️' },
                    { label: 'Register as an Organization', href: '/organizations', icon: '🏥' },
                    { label: 'Register as a Donor',        href: '/donate',        icon: '💛' },
                  ].map(reg => (
                    <Link key={reg.label} to={reg.href}
                      className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium text-brand-muted hover:text-navy hover:bg-mint-dim transition-all duration-200"
                      style={{ border: '1px solid rgba(41,171,226,0.16)' }}>
                      <span aria-hidden="true">{reg.icon}</span>
                      {reg.label}
                    </Link>
                  ))}
                </nav>
              </>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
