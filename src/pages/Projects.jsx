import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import ProjectCard from '../components/ProjectCard'
import { useAuth } from '../context/useAuth'
import { projects } from '../data/projects'

const statusFilters = ['All', 'Active', 'Pending', 'Completed']

const Projects = () => {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [searchText, setSearchText] = useState('')
  const [activeStatus, setActiveStatus] = useState('All')

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(searchText.toLowerCase()) ||
        project.location.toLowerCase().includes(searchText.toLowerCase())

      const matchesStatus = activeStatus === 'All' || project.status === activeStatus

      return matchesSearch && matchesStatus
    })
  }, [searchText, activeStatus])

  const projectMetrics = useMemo(() => {
    const total = projects.length
    const active = projects.filter((project) => project.status === 'Active').length
    const pending = projects.filter((project) => project.status === 'Pending').length

    return { total, active, pending }
  }, [])

  const handleProjectOpen = (projectId) => {
    navigate(`/dpr?projectId=${projectId}`)
  }

  const headerActions = (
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
  )

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="space-y-5 animate-fade-in">
        <PageHeader
          title="Project List"
          description="Select a project to submit daily progress reports from the field."
          actions={headerActions}
        />

        <section className="surface-card grid grid-cols-1 gap-3 p-4 sm:grid-cols-3 sm:p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Total Projects</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{projectMetrics.total}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Active Sites</p>
            <p className="mt-1 text-2xl font-semibold text-teal-700">{projectMetrics.active}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Pending Start</p>
            <p className="mt-1 text-2xl font-semibold text-orange-700">{projectMetrics.pending}</p>
          </div>
        </section>

        <section className="surface-card p-4 sm:p-5">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <input
              type="search"
              placeholder="Search by project name or location"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              className="app-input md:max-w-sm"
            />

            <div className="flex flex-wrap gap-2">
              {statusFilters.map((status) => {
                const isActive = activeStatus === status
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setActiveStatus(status)}
                    className={`filter-chip ${isActive ? 'filter-chip-active' : ''}`}
                  >
                    {status}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <section className="elevated-grid rounded-2xl">
          {filteredProjects.length ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onSelect={handleProjectOpen} />
              ))}
            </div>
          ) : (
            <p className="surface-card rounded-xl border-dashed p-8 text-center text-sm text-slate-600">
              No projects found for the current filter.
            </p>
          )}
        </section>
      </div>
    </main>
  )
}

export default Projects
