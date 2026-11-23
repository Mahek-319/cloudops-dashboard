import { useState } from 'react'
import './App.css'
import CreateProject from './CreateProject.jsx'

function AuthScreen() {
  const [mode, setMode] = useState('register')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('Backend authentication is not connected yet. Your details have not been saved.')
  }

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <div className="auth-brand">
          <div className="brand-icon">C</div>
          <span className="brand-name">CloudOps</span>
        </div>

        <div className="auth-brand-content">
          <div className="auth-illustration">
            <div className="illustration-cloud">☁</div>
            <div className="illustration-node node-one">AWS</div>
            <div className="illustration-node node-two">CI/CD</div>
            <div className="illustration-node node-three">Metrics</div>
            <div className="illustration-center">C</div>
            <div className="illustration-line line-one" />
            <div className="illustration-line line-two" />
            <div className="illustration-line line-three" />
          </div>

          <h1>One dashboard.<br />Complete cloud visibility.</h1>
          <p>
            Monitor infrastructure, manage deployments, and understand
            application health from one centralized workspace.
          </p>
        </div>

        <div className="auth-panel-footer">
          CloudOps Dashboard · AWS DevOps Platform
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-form-wrapper">
          <div className="mobile-brand">
            <div className="brand-icon">C</div>
            <span className="brand-name">CloudOps</span>
          </div>

          <div className="auth-heading">
            <span className="auth-eyebrow">GET STARTED</span>
            <h2>{mode === 'register' ? 'Create your account' : 'Welcome back'}</h2>
            <p>
              {mode === 'register'
                ? 'Create an account to set up your cloud workspace.'
                : 'Sign in to access your CloudOps workspace.'}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="form-group">
                <label className="form-label" htmlFor="fullName">Full name</label>
                <input
                  className="form-input"
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email address</label>
              <input
                className="form-input"
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <div className="password-field">
                <input
                  className="form-input"
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  minLength={8}
                  required
                />
                <button
                  className="password-toggle"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              {mode === 'register' && (
                <p className="form-help">Use at least 8 characters.</p>
              )}
            </div>

            {message && (
              <div className="auth-message" role="status">{message}</div>
            )}

            <button className="primary-button auth-submit" type="submit">
              {mode === 'register' ? 'Create account' : 'Sign in'}
              <span>→</span>
            </button>
          </form>

          <div className="auth-switch">
            {mode === 'register' ? 'Already have an account?' : 'New to CloudOps?'}
            {' '}
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'register' ? 'login' : 'register')
                setMessage('')
              }}
            >
              {mode === 'register' ? 'Sign in' : 'Create account'}
            </button>
          </div>

          <p className="auth-security">
            <span>⌑</span> Your workspace will use secure authentication.
          </p>
        </div>
      </section>
    </main>
  )
}

function App() {
  const preview = new URLSearchParams(window.location.search).get('preview')
  return preview === 'project' ? <CreateProject /> : <AuthScreen />
}

export default App
