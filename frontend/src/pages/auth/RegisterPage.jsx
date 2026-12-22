
import { useState } from 'react'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  Phone,
  UserRound,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import './RegisterPage.css'

const INDIAN_MOBILE_PATTERN = /^(?:[6-9]\d{9}|\+91[6-9]\d{9})$/

function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false,
  })

  const [passwordVisible, setPasswordVisible] = useState(false)
  const [confirmPasswordVisible, setConfirmPasswordVisible] =
    useState(false)

  const [mobileTouched, setMobileTouched] = useState(false)

  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('info')

  // =========================================
  // MOBILE NUMBER VALIDATION
  // =========================================

  const mobileError = !mobileTouched
    ? ''
    : !formData.mobile
      ? 'Mobile number is required.'
      : !INDIAN_MOBILE_PATTERN.test(formData.mobile)
        ? 'Enter a valid 10-digit Indian mobile number.'
        : ''

  // =========================================
  // PASSWORD VALIDATION RULES
  // =========================================

  const passwordRules = [
    {
      label: 'At least 8 characters',
      valid: formData.password.length >= 8,
    },
    {
      label: 'One uppercase letter (A-Z)',
      valid: /[A-Z]/.test(formData.password),
    },
    {
      label: 'One lowercase letter (a-z)',
      valid: /[a-z]/.test(formData.password),
    },
    {
      label: 'One number (0-9)',
      valid: /[0-9]/.test(formData.password),
    },
    {
      label: 'One special character',
      valid: /[^A-Za-z0-9\s]/.test(formData.password),
    },
  ]

  // All password rules must pass.
  const isPasswordValid = passwordRules.every(
    (rule) => rule.valid
  )

  // =========================================
  // CONFIRM PASSWORD VALIDATION
  // =========================================

  const confirmPasswordError =
    formData.confirmPassword &&
    formData.password !== formData.confirmPassword
      ? 'Passwords do not match.'
      : ''

  const passwordsMatch =
    formData.confirmPassword.length > 0 &&
    formData.password === formData.confirmPassword

  // =========================================
  // HANDLE FORM INPUT CHANGES
  // =========================================

  function handleChange(event) {
    const { name, value, type, checked } = event.target

    let nextValue = type === 'checkbox' ? checked : value

    // Remove alphabets and special characters
    // from mobile number immediately.
    if (name === 'mobile') {
      const hasLeadingPlus = value.trimStart().startsWith('+')
      const digitsOnly = value.replace(/\D/g, '')

      nextValue = hasLeadingPlus
        ? `+${digitsOnly.slice(0, 12)}`
        : digitsOnly.slice(0, 10)

      setMobileTouched(true)
    }

    setFormData((currentData) => ({
      ...currentData,
      [name]: nextValue,
    }))

    setMessage('')
  }

  // =========================================
  // HANDLE FORM SUBMISSION
  // =========================================

  function handleSubmit(event) {
    event.preventDefault()

    setMobileTouched(true)

    if (!INDIAN_MOBILE_PATTERN.test(formData.mobile)) {
      setMessageType('error')
      setMessage('Please enter a valid mobile number.')
      return
    }

    if (!isPasswordValid) {
      setMessageType('error')
      setMessage('Please satisfy all password requirements.')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setMessageType('error')
      setMessage('Passwords do not match.')
      return
    }

    setMessageType('info')
    setMessage(
      'Validation completed successfully. Registration API is not connected yet. No account was created or data saved.'
    )
  }

  // =========================================
  // REGISTRATION PAGE UI
  // =========================================

  return (
    <main className="register-shell">

      {/* LEFT BRANDING SECTION */}

      <section className="register-brand-panel">
        <Link to="/login" className="register-brand">
          <span className="register-brand-mark">
            <span />
            <span />
          </span>

          <span>
            CREDENCE
            <span className="register-brand-period">.</span>
          </span>
        </Link>

        <div className="register-brand-copy">
          <p className="register-eyebrow">
            <span />
            BANKING, IN A BETTER LIGHT
          </p>

          <h1>
            Start your journey.
            <br />
            Stay <em>in control.</em>
          </h1>

          <p>
            Create your CREDENCE profile and get a clearer view
            of your credit card experience.
          </p>
        </div>


{/* ANIMATED CREDENCE CREDIT CARD */}

<div className="register-card-showcase">
  <div className="register-card-scene">

    <div className="register-flip-card">

      {/* FRONT SIDE */}

      <div className="register-card-face register-card-front">

        <div className="register-card-top">
          <span className="register-card-brand">
            CREDENCE<span>.</span>
          </span>

          <span className="register-card-demo">
            DEMO CARD
          </span>
        </div>

        <div className="register-card-chip">
          <span />
          <span />
          <span />
        </div>

        <p className="register-card-number">
          •••• •••• •••• 4829
        </p>

        <div className="register-card-bottom">

          <div>
            <span>CARDHOLDER</span>
            <strong>YOUR NAME</strong>
          </div>

          <div>
            <span>VALID THRU</span>
            <strong>MM/YY</strong>
          </div>

        </div>

        <div className="register-card-decoration" />

      </div>

      {/* BACK SIDE */}

      <div
        className="register-card-face register-card-back"
        aria-hidden="true"
      >

        <div className="register-card-magnetic-strip" />

        <div className="register-card-signature">
          <span>AUTHORIZED SIGNATURE</span>
          <div />
        </div>

        <div className="register-card-back-details">
          <span>DEMO CARD</span>
          <strong>CREDENCE</strong>
        </div>

        <p className="register-card-notice">
          ILLUSTRATIVE CARD · NOT VALID FOR PAYMENTS
        </p>

        <div className="register-card-back-decoration" />

      </div>

    </div>

  </div>

  <p className="register-card-caption">
    Designed for smarter credit management.
  </p>
</div>


        <div className="register-feature">
          <span className="register-feature-icon">
            <ShieldCheck size={21} />
          </span>

          <div>
            <strong>Security comes first</strong>
            <p>Your account information is protected.</p>
          </div>
        </div>

        <div className="register-brand-footer">
          <span>© 2026 CREDENCE Financial</span>
          <span>Build your financial confidence.</span>
        </div>
      </section>

      {/* RIGHT REGISTRATION FORM */}

      <section
        className="register-form-panel"
        aria-labelledby="register-title"
      >
        <div className="register-form-content">

          {/* FORM HEADER */}

          <div className="register-heading">
            <span className="register-welcome-icon">
              <UserRound size={19} />
            </span>

            <p className="register-form-eyebrow">
              CREATE YOUR PROFILE
            </p>

            <h2 id="register-title">Create your account</h2>

            <p>
              Enter your details to get started with CREDENCE.
            </p>
          </div>

          <form
            className="register-form"
            onSubmit={handleSubmit}
          >

            {/* FULL NAME */}

            <div className="register-field">
              <label htmlFor="fullName">Full name</label>

              <div className="register-input-wrap">
                <UserRound size={18} aria-hidden="true" />

                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  minLength={2}
                  maxLength={100}
                  required
                />
              </div>
            </div>

            {/* EMAIL AND MOBILE */}

            <div className="register-field-grid">

              {/* EMAIL */}

              <div className="register-field">
                <label htmlFor="email">Email address</label>

                <div className="register-input-wrap">
                  <Mail size={18} aria-hidden="true" />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    maxLength={150}
                    required
                  />
                </div>
              </div>

              {/* MOBILE NUMBER */}

              <div className="register-field">
                <label htmlFor="mobile">Mobile number</label>

                <div
                  className={`register-input-wrap ${
                    mobileError ? 'register-input-invalid' : ''
                  }`}
                >
                  <Phone size={18} aria-hidden="true" />

                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    inputMode="tel"
                    placeholder="+91 9876543210"
                    value={formData.mobile}
                    onChange={handleChange}
                    onBlur={() => setMobileTouched(true)}
                    onInvalid={() => setMobileTouched(true)}
                    autoComplete="tel"
                    maxLength={13}
                    aria-invalid={Boolean(mobileError)}
                    aria-describedby={
                      mobileError ? 'mobile-error' : undefined
                    }
                    required
                  />
                </div>

                {mobileError && (
                  <p
                    className="register-field-error"
                    id="mobile-error"
                    role="alert"
                  >
                    {mobileError}
                  </p>
                )}
              </div>
            </div>

            {/* PASSWORD */}

            <div className="register-field">
              <label htmlFor="password">Password</label>

              <div className="register-input-wrap">
                <LockKeyhole size={18} aria-hidden="true" />

                <input
                  id="password"
                  name="password"
                  type={passwordVisible ? 'text' : 'password'}
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  className="register-password-toggle"
                  type="button"
                  onClick={() =>
                    setPasswordVisible((visible) => !visible)
                  }
                  aria-label={
                    passwordVisible ? 'Hide password' : 'Show password'
                  }
                >
                  {passwordVisible ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {/* LIVE PASSWORD VALIDATION CHECKLIST */}

              <div
                className="register-password-rules"
                aria-label="Password requirements"
              >
                {passwordRules.map((rule) => (
                  <div
                    key={rule.label}
                    className={
                      rule.valid ? 'rule-valid' : 'rule-invalid'
                    }
                    key={rule.label}
                  >
                    {rule.valid ? (
                      <CheckCircle2 size={13} />
                    ) : (
                      <Circle size={13} />
                    )}

                    <span>{rule.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CONFIRM PASSWORD */}

            <div className="register-field">
              <label htmlFor="confirmPassword">
                Confirm password
              </label>

              <div
                className={`register-input-wrap ${
                  confirmPasswordError ? 'register-input-invalid' : ''
                }`}
              >
                <LockKeyhole size={18} aria-hidden="true" />

                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={confirmPasswordVisible ? 'text' : 'password'}
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={8}
                  aria-invalid={Boolean(confirmPasswordError)}
                  aria-describedby={
                    confirmPasswordError
                      ? 'confirm-password-error'
                      : undefined
                  }
                  required
                />

                <button
                  className="register-password-toggle"
                  type="button"
                  onClick={() =>
                    setConfirmPasswordVisible((visible) => !visible)
                  }
                  aria-label={
                    confirmPasswordVisible
                      ? 'Hide confirmation password'
                      : 'Show confirmation password'
                  }
                >
                  {confirmPasswordVisible ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              {confirmPasswordError && (
                <p
                  className="register-field-error"
                  id="confirm-password-error"
                  role="alert"
                >
                  {confirmPasswordError}
                </p>
              )}

              {passwordsMatch && (
                <p className="register-password-match">
                  <Check size={13} />
                  Passwords match.
                </p>
              )}
            </div>

            {/* TERMS AND CONDITIONS */}

            <label className="register-terms">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                required
              />

              <span className="register-custom-check">
                <Check size={12} />
              </span>

              <span>
                I agree to the CREDENCE terms and privacy policy.
              </span>
            </label>

            {/* FORM FEEDBACK */}

            {message && (
              <p
                className={`register-message register-message--${messageType}`}
                role="status"
                aria-live="polite"
              >
                {message}
              </p>
            )}

            {/* SUBMIT BUTTON */}

            <button
              className="register-submit-button"
              type="submit"
            >
              Create account
              <ArrowRight size={17} />
            </button>

            <p className="register-demo-note">
              Demo mode · Registration is not connected to a backend.
            </p>
          </form>

          {/* LOGIN NAVIGATION */}

          <p className="register-login-prompt">
            Already have an account?

            <Link to="/login">
              Sign in
              <ArrowRight size={14} />
            </Link>
          </p>

        </div>
      </section>
    </main>
  )
}

export default RegisterPage
