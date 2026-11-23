import { useState } from 'react'

function CreateProject() {
  const [step, setStep] = useState(1)
  const [projectName, setProjectName] = useState('')
  const [description, setDescription] = useState('')
  const [region, setRegion] = useState('ap-south-1')
  const [repository, setRepository] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (projectName.trim().length < 3) {
      setError('Project name must contain at least 3 characters.')
      return
    }

    if (
      repository &&
      !/^https:\/\/github\.com\/[^/]+\/[^/]+\/?$/.test(repository.trim())
    ) {
      setError('Enter a valid GitHub repository URL.')
      return
    }

    const token = sessionStorage.getItem('cloudops_token')

    if (!token) {
      setError('Authentication session not found. Please sign in again.')
      return
    }

    setSaving(true)

    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: projectName.trim(),
          description: description.trim(),
          awsRegion: region,
          githubRepoUrl: repository.trim(),
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Unable to create project.')
        return
      }

      sessionStorage.setItem(
        'cloudops_project',
        JSON.stringify(data.project)
      )

      setStep(2)
    } catch (error) {
      setError('Unable to connect to the server. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="onboarding-page">
      <header className="onboarding-header">
        <div className="brand">
          <div className="brand-icon">C</div>
          <span className="brand-name">CloudOps</span>
        </div>
        <span className="onboarding-step">STEP {step} OF 3</span>
      </header>

      <section className="onboarding-content">
        <div className="onboarding-intro">
          <div className="onboarding-icon">{step === 1 ? '☁' : '🔗'}</div>
          <span className="auth-eyebrow">
            {step === 1 ? 'WELCOME TO CLOUDOPS' : 'CLOUD INTEGRATION'}
          </span>
          <h1>
            {step === 1 ? 'Create your first project' : 'Connect your AWS account'}
          </h1>
          <p>
            {step === 1
              ? 'Set up your cloud workspace with your project details.'
              : 'Prepare a secure AWS connection to monitor your infrastructure.'}
          </p>
        </div>

        {step === 1 ? (
          <form className="card onboarding-form" onSubmit={handleSubmit}>
            <div className="form-section-heading">
              <h2>Project details</h2>
              <p>Tell us about the application you want to monitor.</p>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="projectName">
                Project name *
              </label>
              <input
                className="form-input"
                id="projectName"
                value={projectName}
                onChange={(event) => setProjectName(event.target.value)}
                placeholder="e.g. My Cloud Application"
                minLength={3}
                maxLength={60}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">
                Project description
              </label>
              <textarea
                className="form-textarea"
                id="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Describe what your application does..."
                maxLength={500}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="region">
                AWS region *
              </label>
              <select
                className="form-select"
                id="region"
                value={region}
                onChange={(event) => setRegion(event.target.value)}
              >
                <option value="ap-south-1">Mumbai - ap-south-1</option>
                <option value="ap-south-2">Hyderabad - ap-south-2</option>
                <option value="us-east-1">N. Virginia - us-east-1</option>
                <option value="us-west-2">Oregon - us-west-2</option>
                <option value="eu-west-1">Ireland - eu-west-1</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="repository">
                GitHub repository URL
              </label>
              <input
                className="form-input"
                id="repository"
                type="url"
                value={repository}
                onChange={(event) => setRepository(event.target.value)}
                placeholder="https://github.com/username/repository"
              />
              <p className="form-help">Optional. You can connect it later.</p>
            </div>

            <div className="onboarding-info">
              <span>ⓘ</span>
              Never enter AWS access keys or passwords here. We will use secure AWS IAM authentication.
            </div>

            {error && (
              <div className="auth-message" role="alert">
                {error}
              </div>
            )}

            <div className="onboarding-actions">
              <button
                className="primary-button"
                type="submit"
                disabled={saving}
              >
                {saving ? 'Saving project...' : 'Continue'}
                {!saving && <span> →</span>}
              </button>
            </div>
          </form>
        ) : (
          <div className="card onboarding-form">
            <div className="form-section-heading">
              <h2>AWS account connection</h2>
              <p>Connection status for your selected AWS region.</p>
            </div>

            <div className="aws-connection-status">
              <div>
                <strong>AWS connection</strong>
                <p>Region: {region}</p>
              </div>
              <span className="connection-pending">Not connected</span>
            </div>

            <div className="onboarding-info">
              <span>ⓘ</span>
              For security, CloudOps will use an IAM role with limited permissions. Never share or paste your AWS secret access keys.
            </div>

            <p className="form-help aws-help">
              Actual AWS connection will be implemented through the backend and verified before infrastructure data is displayed.
            </p>

            <div className="onboarding-actions">
              <button
                className="secondary-button"
                type="button"
                onClick={() => setStep(1)}
              >
                ← Back to project details
              </button>
            </div>
          </div>
        )}

        <p className="onboarding-footer">
          Secure cloud management starts with a properly configured project.
        </p>
      </section>
    </main>
  )
}

export default CreateProject
