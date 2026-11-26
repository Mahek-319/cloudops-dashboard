import { useEffect, useState } from 'react'
import './App.css'
import CreateProject from './CreateProject.jsx'

const API = '/api'

function AuthScreen() {
  const [mode, setMode] = useState('register')
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setLoading(true)
    const formData = new FormData(event.currentTarget)

    const payload = {
      email: formData.get('email'),
      password: formData.get('password'),
    }

    if (mode === 'register') {
      payload.fullName = formData.get('fullName')
    }

    const endpoint = mode === 'register'
      ? `${API}/auth/register`
      : `${API}/auth/login`

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.error || 'Something went wrong.')
        return
      }

      sessionStorage.setItem('cloudops_token', data.token)
      window.location.assign('/')
    } catch {
      setMessage('Unable to connect to the server. Please try again.')
    } finally {
      setLoading(false)
    }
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
                  minLength={2}
                  maxLength={100}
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
                  minLength={mode === 'register' ? 8 : undefined}
                  maxLength={72}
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
              <div className="auth-message" role="alert">{message}</div>
            )}

            <button
              className="primary-button auth-submit"
              type="submit"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : mode === 'register'
                  ? 'Create account'
                  : 'Sign in'}
              {!loading && <span>→</span>}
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
                setShowPassword(false)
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

function Dashboard({ user, project }) {
  const [activePage, setActivePage] = useState('Overview')
  const [region, setRegion] = useState(
    project.aws_region || project.awsRegion || 'ap-south-1'
  )
  const [instances, setInstances] = useState([])
  const [ec2Loading, setEc2Loading] = useState(false)
  const [ec2Error, setEc2Error] = useState('')

  const logout = () => {
    sessionStorage.removeItem('cloudops_token')
    sessionStorage.removeItem('cloudops_project')
    window.location.assign('/')
  }

  const fetchInstances = async () => {
    setEc2Loading(true)
    setEc2Error('')

    try {
      const token = sessionStorage.getItem('cloudops_token')
      const response = await fetch(
        `${API}/aws/ec2/instances?region=${encodeURIComponent(region)}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Unable to load EC2 instances.')
      }

      setInstances(data.instances || [])
    } catch (error) {
      setEc2Error(error.message)
      setInstances([])
    } finally {
      setEc2Loading(false)
    }
  }

  useEffect(() => {
    if (activePage === 'Infrastructure') {
      fetchInstances()
    }
  }, [activePage, region])

  const navigation = [
    { name: 'Overview', icon: '⌂' },
    { name: 'Infrastructure', icon: '▦' },
    { name: 'Deployment', icon: '⇧' },
    { name: 'Observability', icon: '◉' },
  ]

  const pageDescriptions = {
    Overview: 'Your cloud workspace at a glance.',
    Infrastructure: 'Explore your AWS infrastructure resources.',
    Deployment: 'Track your application deployment workflow.',
    Observability: 'Monitor application health and performance.',
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-topbar">
        <div className="dashboard-brand">☁ CloudOps</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <span className="dashboard-region">AWS · {region}</span>
          <span className="dashboard-user">{user?.email || 'Account'}</span>
          <button className="primary-button" onClick={logout}>Sign out</button>
        </div>
      </header>

      <div className="dashboard-layout">
        <aside className="dashboard-sidebar">
          <p className="dashboard-nav-label">WORKSPACE</p>
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`dashboard-nav-item ${activePage === item.name ? 'active' : ''}`}
              onClick={() => setActivePage(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </aside>

        <section className="dashboard-main">
          <div className="dashboard-heading">
            <div>
              <p className="dashboard-muted">CLOUD WORKSPACE / {activePage.toUpperCase()}</p>
              <h1>{activePage === 'Overview' ? 'Welcome to CloudOps' : activePage}</h1>
              <p className="dashboard-muted">{pageDescriptions[activePage]}</p>
            </div>
            <span className="dashboard-region">Region: {region}</span>
          </div>

          {activePage === 'Overview' && (
            <>
              <h2 className="dashboard-section-title">Project overview</h2>
              <article className="dashboard-card dashboard-project-card">
                <h3>{project.name}</h3>
                <p>{project.description || 'No project description added.'}</p>
                <div className="dashboard-project-details">
                  <div>
                    <span className="dashboard-detail-label">AWS REGION</span>
                    <span className="dashboard-detail-value">{region}</span>
                  </div>
                  <div>
                    <span className="dashboard-detail-label">GITHUB REPOSITORY</span>
                    <span className="dashboard-detail-value">
                      {project.github_repo_url || project.githubRepoUrl || 'Not configured'}
                    </span>
                  </div>
                  <div>
                    <span className="dashboard-detail-label">AWS CONNECTION</span>
                    <span className="dashboard-status">Configured</span>
                  </div>
                  <div>
                    <span className="dashboard-detail-label">PROJECT STATUS</span>
                    <span className="dashboard-status">Setup in progress</span>
                  </div>
                </div>
              </article>

              <h2 className="dashboard-section-title">Platform modules</h2>
              <div className="dashboard-grid">
                {navigation.slice(1).map((item) => (
                  <button
                    key={item.name}
                    className="dashboard-card"
                    style={{ textAlign: 'left', cursor: 'pointer' }}
                    onClick={() => setActivePage(item.name)}
                  >
                    <h3>{item.icon} {item.name}</h3>
                    <p>{pageDescriptions[item.name]}</p>
                    <span className="dashboard-status">
                      {item.name === 'Infrastructure' ? 'AWS integration' : 'Awaiting integration'}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}

          {activePage === 'Infrastructure' && (
            <>
              <div className="dashboard-grid">
                <article className="dashboard-card">
                  <span className="dashboard-detail-label">TOTAL INSTANCES</span>
                  <h2>{instances.length}</h2>
                </article>
                <article className="dashboard-card">
                  <span className="dashboard-detail-label">RUNNING</span>
                  <h2>{instances.filter(item => item.state === 'running').length}</h2>
                </article>
                <article className="dashboard-card">
                  <span className="dashboard-detail-label">STOPPED</span>
                  <h2>{instances.filter(item => item.state === 'stopped').length}</h2>
                </article>
              </div>

              <article className="dashboard-card" style={{ marginTop: 20 }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap'
                }}>
                  <h3>EC2 Instances</h3>

                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <select
                      value={region}
                      onChange={event => setRegion(event.target.value)}
                      style={{ padding: '8px 12px', borderRadius: '8px' }}
                    >
                      <option value="ap-south-1">Asia Pacific (Mumbai)</option>
                      <option value="ap-south-2">Asia Pacific (Hyderabad)</option>
                      <option value="us-east-1">US East (N. Virginia)</option>
                      <option value="us-west-2">US West (Oregon)</option>
                      <option value="eu-west-1">Europe (Ireland)</option>
                    </select>

                    <button
                      className="primary-button"
                      onClick={fetchInstances}
                      disabled={ec2Loading}
                    >
                      {ec2Loading ? 'Refreshing...' : 'Refresh'}
                    </button>
                  </div>
                </div>

                {ec2Loading ? (
                  <p>Loading EC2 instances...</p>
                ) : ec2Error ? (
                  <p role="alert">{ec2Error}</p>
                ) : instances.length === 0 ? (
                  <p>No EC2 instances found in {region}.</p>
                ) : (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      textAlign: 'left'
                    }}>
                      <thead>
                        <tr>
                          {[
                            'Name',
                            'Instance ID',
                            'Type',
                            'State',
                            'Public IP',
                            'Private IP',
                            'Availability Zone'
                          ].map(label => (
                            <th key={label} style={{ padding: '12px 8px' }}>{label}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {instances.map(instance => (
                          <tr key={instance.instanceId}>
                            <td style={{ padding: '12px 8px' }}>{instance.name || '—'}</td>
                            <td style={{ padding: '12px 8px' }}>{instance.instanceId}</td>
                            <td style={{ padding: '12px 8px' }}>{instance.instanceType}</td>
                            <td style={{ padding: '12px 8px' }}>{instance.state}</td>
                            <td style={{ padding: '12px 8px' }}>{instance.publicIpAddress || '—'}</td>
                            <td style={{ padding: '12px 8px' }}>{instance.privateIpAddress || '—'}</td>
                            <td style={{ padding: '12px 8px' }}>{instance.availabilityZone || '—'}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </article>
            </>
          )}

          {['Deployment', 'Observability'].includes(activePage) && (
            <article className="dashboard-card">
              <h3>{activePage}</h3>
              <p>{pageDescriptions[activePage]}</p>
              <span className="dashboard-status">Integration pending</span>
              <p>Live information will appear here when this module is integrated.</p>
            </article>
          )}
        </section>
      </div>
    </main>
  )
}

function App() {
  const [status, setStatus] = useState('loading')
  const [user, setUser] = useState(null)
  const [project, setProject] = useState(null)

  useEffect(() => {
    const token = sessionStorage.getItem('cloudops_token')

    if (!token) {
      setStatus('logged-out')
      return
    }

    const headers = {
      Authorization: `Bearer ${token}`,
    }

    const loadWorkspace = async () => {
      try {
        const [userResponse, projectResponse] = await Promise.all([
          fetch(`${API}/auth/me`, { headers }),
          fetch(`${API}/projects`, { headers }),
        ])

        if (userResponse.status === 401 || projectResponse.status === 401) {
          sessionStorage.removeItem('cloudops_token')
          setStatus('logged-out')
          return
        }

        if (!userResponse.ok || !projectResponse.ok) {
          throw new Error('Unable to load workspace.')
        }

        const userData = await userResponse.json()
        const projectData = await projectResponse.json()

        setUser(userData.user || userData)
        setProject(projectData.project || null)
        setStatus(projectData.project ? 'dashboard' : 'create-project')
      } catch {
        setStatus('error')
      }
    }

    loadWorkspace()
  }, [])

  if (status === 'loading') {
    return <main style={{ padding: 40 }}>Loading your CloudOps workspace...</main>
  }
  if (status === 'logged-out') return <AuthScreen />

  if (status === 'create-project') return <CreateProject />

  if (status === 'dashboard') {
    return <Dashboard user={user} project={project} />
  } 

  return (
    <main style={{ padding: 40 }}>
      <h2>Unable to load your workspace</h2>
      <p>Please refresh the page or sign in again.</p>
      <button
        className="primary-button"
        onClick={() => {
          sessionStorage.removeItem('cloudops_token')
          window.location.assign('/')
        }}
      >
        Sign in again
      </button>
    </main>
  )
}

export default App
