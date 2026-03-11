import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { validateLoginForm } from '../utils/validation'

const initialValues = {
  email: '',
  password: '',
}

const Login = () => {
  const navigate = useNavigate()
  const { isAuthenticated, login } = useAuth()
  const [formValues, setFormValues] = useState(initialValues)
  const [formErrors, setFormErrors] = useState({})
  const [authError, setAuthError] = useState('')

  const helperText = useMemo(
    () => 'Use test@test.com and 123456 to sign in.',
    [],
  )

  if (isAuthenticated) {
    return <Navigate to="/projects" replace />
  }

  const handleFieldChange = (event) => {
    const { name, value } = event.target

    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }))

    setFormErrors((previousErrors) => ({
      ...previousErrors,
      [name]: undefined,
    }))
    setAuthError('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateLoginForm(formValues)
    setFormErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    const authResult = login(formValues)
    if (authResult.success) {
      navigate('/projects', { replace: true })
      return
    }

    setAuthError(authResult.message)
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-4 py-8 sm:px-6">
      <section className="login-layout w-full animate-fade-in">
        <aside className="accent-panel order-2 md:order-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-100">FieldOps HQ</p>
          <h2 className="mt-2 text-2xl font-semibold">Crew. Site. Progress.</h2>
          <p className="mt-2 text-sm text-slate-100/90">
            Centralize site reporting with quick DPR updates, project-level visibility, and daily field logs.
          </p>
          <ul className="mt-5">
            <li>
              <span aria-hidden="true">●</span>
              Live project tracking with status filters
            </li>
            <li>
              <span aria-hidden="true">●</span>
              Structured DPR form with image uploads
            </li>
            <li>
              <span aria-hidden="true">●</span>
              Fast access for field supervisors
            </li>
          </ul>
        </aside>

        <section className="surface-card-strong order-1 p-6 md:order-2 sm:p-8">
          <p className="section-kicker">Secure Access</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">Construction Site Login</h1>
          <p className="mt-2 text-sm text-slate-600">{helperText}</p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm font-medium text-slate-700">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formValues.email}
                onChange={handleFieldChange}
                autoComplete="email"
                className="app-input"
                placeholder="name@company.com"
              />
              {formErrors.email ? <p className="text-sm text-rose-600">{formErrors.email}</p> : null}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="password" className="text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formValues.password}
                onChange={handleFieldChange}
                autoComplete="current-password"
                className="app-input"
                placeholder="Enter password"
              />
              {formErrors.password ? (
                <p className="text-sm text-rose-600">{formErrors.password}</p>
              ) : null}
            </div>

            {authError ? (
              <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{authError}</p>
            ) : null}

            <button
              type="submit"
              className="btn-primary w-full px-4 py-2.5 text-sm"
            >
              Login
            </button>
          </form>
        </section>
      </section>
    </main>
  )
}

export default Login
