import { useState } from 'react'
import './App.css'

function App() {
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setNotice('This sign-in form is a preview and is not connected to an account.')
  }

  function handlePreviewLink(event, destination) {
    event.preventDefault()
    setNotice(`${destination} is not available in this preview.`)
  }

  return (
    <main className="login-page">
      <section className="story-panel" aria-label="Marketlane shopping">
        <a className="brand brand-light" href="#home" aria-label="Marketlane home" onClick={(event) => handlePreviewLink(event, 'Marketlane home')}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 11.5 8 26h16l3-14.5M4 11.5h24L24 6H8l-4 5.5Z" />
              <path d="M12 16v6m8-6v6" />
            </svg>
          </span>
          <span>marketlane</span>
        </a>

        <div className="story-copy">
          <p className="eyebrow">A little joy, delivered</p>
          <h1>Good finds.<br />Great feelings.</h1>
          <p className="story-description">
            Your everyday favorites and your next favorite thing, all in one place.
          </p>
        </div>

        <div className="story-footer">
          <span className="decorative-spark" aria-hidden="true">✳</span>
          <p>Thoughtful picks for the way you live.</p>
        </div>
        <span className="sunburst" aria-hidden="true">✳</span>
        <span className="orbit orbit-one" aria-hidden="true" />
        <span className="orbit orbit-two" aria-hidden="true" />
      </section>

      <section className="form-panel" aria-labelledby="welcome-heading">
        <a className="brand brand-mobile" href="#home" aria-label="Marketlane home" onClick={(event) => handlePreviewLink(event, 'Marketlane home')}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" fill="none">
              <path d="M5 11.5 8 26h16l3-14.5M4 11.5h24L24 6H8l-4 5.5Z" />
              <path d="M12 16v6m8-6v6" />
            </svg>
          </span>
          <span>marketlane</span>
        </a>

        <div className="form-wrap">
          <div className="form-heading">
            <p className="eyebrow">Welcome back</p>
            <h2 id="welcome-heading">Sign in to your account</h2>
            <p className="intro">Pick up right where you left off.</p>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="field">
              <div className="label-row">
                <label htmlFor="password">Password</label>
                <a className="text-link" href="#forgot-password" onClick={(event) => handlePreviewLink(event, 'Password recovery')}>Forgot password?</a>
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                required
              />
            </div>

            <label className="remember-option">
              <input type="checkbox" name="remember" />
              <span className="custom-checkbox" aria-hidden="true" />
              <span>Remember me</span>
            </label>

            <button className="sign-in-button" type="submit">
              Sign in
              <span aria-hidden="true">→</span>
            </button>
            <p className="form-notice" role="status" aria-live="polite">{notice}</p>
          </form>

          <p className="join-note">New to Marketlane? <a className="text-link" href="#create-account" onClick={(event) => handlePreviewLink(event, 'Account creation')}>Create an account</a></p>
        </div>

        <footer className="form-footer">
          <span>© 2025 Marketlane</span>
          <a href="#privacy" onClick={(event) => handlePreviewLink(event, 'Privacy information')}>Privacy</a>
          <a href="#help" onClick={(event) => handlePreviewLink(event, 'Help')}>Help</a>
        </footer>
      </section>
    </main>
  )
}

export default App
