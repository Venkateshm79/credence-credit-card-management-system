import { useState } from 'react'
import { ArrowRight, Check, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import './LoginPage.css'

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
    </span>
  )
}

function LoginPage() {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [demoMessage, setDemoMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setDemoMessage('Demo mode: sign-in is not connected yet. No credentials were sent or saved.')
  }

  return (
    <main className="auth-shell">
      <section className="brand-panel" aria-label="Credence banking">
        <div className="brand-panel__glow" aria-hidden="true" />
        <Link className="brand" to="/login" aria-label="Credence home">
          <BrandMark />
          <span>CREDENCE<span className="brand__period">.</span></span>
        </Link>

        <div className="brand-copy">
          <p className="eyebrow"><span /> BANKING, IN A BETTER LIGHT</p>
          <h1>Your money,<br />moving <em>forward.</em></h1>
          <p className="brand-copy__body">A clearer view of your cards, spending, and what comes next.</p>
        </div>

        <div className="card-stage" aria-label="Illustration of a Credence credit card">
          <div className="orbit orbit--one" />
          <div className="orbit orbit--two" />
          <div className="credit-card">
            <div className="credit-card__top">
              <span className="credit-card__name">CREDENCE<span>.</span></span>
              <span className="card-contactless" aria-label="Contactless"><span /><span /><span /></span>
            </div>
            <div className="chip" aria-hidden="true"><i /><i /><i /><i /></div>
            <div className="credit-card__number">•••• &nbsp; •••• &nbsp; •••• &nbsp; 4829</div>
            <div className="credit-card__bottom"><span>EVERYDAY SIGNATURE</span><span>VISA</span></div>
            <div className="card-sheen" />
          </div>
          <div className="card-note"><span className="card-note__icon"><Check size={14} /></span><span><b>All in one place</b><small>Your cards, at a glance</small></span></div>
        </div>

        <div className="brand-footer"><span><ShieldCheck size={15} /> Account security</span><span>Secure access</span></div>
      </section>

      <section className="form-panel" aria-labelledby="login-title">
        <div className="mobile-brand"><BrandMark /><span>CREDENCE<span className="brand__period">.</span></span></div>
        <div className="login-content">
          <div className="login-heading">
            <span className="welcome-icon"><Sparkles size={18} /></span>
            <p className="eyebrow login-eyebrow">WELCOME BACK</p>
            <h2 id="login-title">Sign in to your account</h2>
            <p className="login-subtitle">Pick up right where you left off.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="field-group">
              <label htmlFor="identity">Email or username</label>
              <div className="input-wrap">
                <Mail size={18} aria-hidden="true" />
                <input id="identity" name="identity" type="text" autoComplete="username" placeholder="you@example.com" required />
              </div>
            </div>

            <div className="field-group">
              <div className="field-label-row"><label htmlFor="password">Password</label><a href="mailto:support@credence.example?subject=Password%20help">Forgot password?</a></div>
              <div className="input-wrap">
                <LockKeyhole size={18} aria-hidden="true" />
                <input id="password" name="password" type={passwordVisible ? 'text' : 'password'} autoComplete="current-password" placeholder="Enter your password" required />
                <button className="password-toggle" type="button" onClick={() => setPasswordVisible((visible) => !visible)} aria-label={passwordVisible ? 'Hide password' : 'Show password'} aria-pressed={passwordVisible}>
                  {passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <label className="remember-option"><input type="checkbox" name="remember" /><span className="custom-check"><Check size={12} /></span><span>Remember me</span></label>

            <button className="sign-in-button" type="submit">Sign in <ArrowRight size={17} /></button>
            <p className="demo-note" role="status" aria-live="polite">{demoMessage || 'Demo mode · Sign-in is not connected yet.'}</p>
          </form>

          <p className="register-prompt">New to Credence? <Link to="/register">Create an account <ArrowRight size={14} /></Link></p>
        </div>
        <footer className="form-footer"><span>© 2026 Credence Financial</span><a href="mailto:support@credence.example">Need help?</a></footer>
      </section>
    </main>
  )
}

export default LoginPage
