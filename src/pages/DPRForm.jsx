import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import ImageUploadPreview from '../components/ImageUploadPreview'
import PageHeader from '../components/PageHeader'
import Toast from '../components/Toast'
import { weatherOptions } from '../constants/weatherOptions'
import { useAuth } from '../context/useAuth'
import { projects } from '../data/projects'
import { validateDprForm } from '../utils/validation'

const createInitialFormValues = (projectId) => ({
  projectId,
  date: '',
  weather: '',
  workDescription: '',
  workerCount: '',
  images: [],
})

const DPRForm = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { logout } = useAuth()

  const preselectedProject = searchParams.get('projectId') ?? ''
  const [formValues, setFormValues] = useState(() => createInitialFormValues(preselectedProject))
  const [formErrors, setFormErrors] = useState({})
  const [showToast, setShowToast] = useState(false)

  const projectOptions = useMemo(() => projects, [])

  const handleInputChange = (event) => {
    const { name, value } = event.target

    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: value,
    }))

    setFormErrors((previousErrors) => ({
      ...previousErrors,
      [name]: undefined,
    }))
  }

  const handleImageChange = (selectedFiles) => {
    const currentImageCount = formValues.images.length

    setFormValues((previousValues) => {
      const existingImages = previousValues.images
      const availableSlots = 3 - existingImages.length
      const filesToAdd = selectedFiles.slice(0, Math.max(availableSlots, 0))

      const mappedImages = filesToAdd.map((file) => ({
        id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
      }))

      return {
        ...previousValues,
        images: [...existingImages, ...mappedImages],
      }
    })

    setFormErrors((previousErrors) => {
      if (selectedFiles.length + currentImageCount > 3) {
        return {
          ...previousErrors,
          images: 'You can upload a maximum of 3 images.',
        }
      }

      return {
        ...previousErrors,
        images: undefined,
      }
    })
  }

  const handleRemoveImage = (imageId) => {
    setFormValues((previousValues) => {
      const imageToRemove = previousValues.images.find((image) => image.id === imageId)
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.previewUrl)
      }

      return {
        ...previousValues,
        images: previousValues.images.filter((image) => image.id !== imageId),
      }
    })
  }

  const resetForm = () => {
    formValues.images.forEach((image) => URL.revokeObjectURL(image.previewUrl))
    setFormValues(createInitialFormValues(''))
    setFormErrors({})
  }

  useEffect(() => {
    return () => {
      formValues.images.forEach((image) => URL.revokeObjectURL(image.previewUrl))
    }
  }, [formValues.images])

  const handleSubmit = async (event) => {
    event.preventDefault()

    const validationErrors = validateDprForm(formValues)
    setFormErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      return
    }

    await fetch('data:application/json,{"status":"ok"}', {
      method: 'POST',
    })

    setShowToast(true)
    resetForm()

    setTimeout(() => {
      navigate('/projects')
    }, 1200)
  }

  const headerActions = (
    <>
      <button
        type="button"
        onClick={() => navigate('/projects')}
        className="btn-secondary px-3 py-2 text-sm"
      >
        Back to Projects
      </button>
      <button
        type="button"
        onClick={() => {
          logout()
          navigate('/login', { replace: true })
        }}
        className="btn-ghost px-3 py-2 text-sm"
      >
        Logout
      </button>
    </>
  )

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="space-y-5 animate-fade-in">
        <PageHeader
          title="Daily Progress Report"
          description="Capture on-site activities and submit DPR updates for today."
          actions={headerActions}
        />

        <form
          onSubmit={handleSubmit}
          noValidate
          className="surface-card-strong space-y-5 p-5 sm:p-6"
        >
          <section className="form-section">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Project Info</p>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="projectId" className="text-sm font-medium text-slate-700">
                  Project
                </label>
                <select
                  id="projectId"
                  name="projectId"
                  value={formValues.projectId}
                  onChange={handleInputChange}
                  className="app-select"
                >
                  <option value="">Select a project</option>
                  {projectOptions.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </select>
                {formErrors.projectId ? (
                  <p className="text-sm text-rose-600">{formErrors.projectId}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="date" className="text-sm font-medium text-slate-700">
                  Date
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={formValues.date}
                  onChange={handleInputChange}
                  className="app-input"
                />
                {formErrors.date ? <p className="text-sm text-rose-600">{formErrors.date}</p> : null}
              </div>
            </div>
          </section>

          <section className="form-section">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Site Conditions</p>
            <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="weather" className="text-sm font-medium text-slate-700">
                  Weather
                </label>
                <select
                  id="weather"
                  name="weather"
                  value={formValues.weather}
                  onChange={handleInputChange}
                  className="app-select"
                >
                  <option value="">Select weather</option>
                  {weatherOptions.map((weather) => (
                    <option key={weather.value} value={weather.value}>
                      {weather.label}
                    </option>
                  ))}
                </select>
                {formErrors.weather ? (
                  <p className="text-sm text-rose-600">{formErrors.weather}</p>
                ) : null}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="workerCount" className="text-sm font-medium text-slate-700">
                  Worker Count
                </label>
                <input
                  id="workerCount"
                  name="workerCount"
                  type="number"
                  min="1"
                  value={formValues.workerCount}
                  onChange={handleInputChange}
                  className="app-input"
                />
                {formErrors.workerCount ? (
                  <p className="text-sm text-rose-600">{formErrors.workerCount}</p>
                ) : null}
              </div>
            </div>
          </section>

          <section className="form-section space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Daily Notes</p>
            <div className="space-y-1.5">
              <label htmlFor="workDescription" className="text-sm font-medium text-slate-700">
                Work Description
              </label>
              <textarea
                id="workDescription"
                name="workDescription"
                rows="4"
                value={formValues.workDescription}
                onChange={handleInputChange}
                className="app-textarea"
                placeholder="Describe major work completed and site observations"
              />
              {formErrors.workDescription ? (
                <p className="text-sm text-rose-600">{formErrors.workDescription}</p>
              ) : null}
            </div>
          </section>

          <section className="form-section">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Photo Log</p>
            <div className="mt-3">
              <ImageUploadPreview
                images={formValues.images}
                onChange={handleImageChange}
                onRemove={handleRemoveImage}
                error={formErrors.images}
              />
            </div>
          </section>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={resetForm}
              className="btn-ghost px-4 py-2.5 text-sm"
            >
              Reset
            </button>
            <button
              type="submit"
              className="btn-primary px-4 py-2.5 text-sm"
            >
              Submit DPR
            </button>
          </div>
        </form>

        <Toast
          message="DPR submitted successfully. Redirecting to project list..."
          visible={showToast}
          onClose={() => setShowToast(false)}
        />
      </div>
    </main>
  )
}

export default DPRForm
