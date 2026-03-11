import StatusBadge from './StatusBadge'

const formatDate = (dateText) =>
  new Date(dateText).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

const ProjectCard = ({ project, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(project.id)}
      className="group surface-card w-full p-5 text-left transition duration-200 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-base font-semibold text-slate-900 sm:text-lg">{project.name}</h3>
        <StatusBadge status={project.status} />
      </div>
      <dl className="mt-4 space-y-2 text-sm text-slate-600">
        <div className="flex justify-between gap-3">
          <dt className="font-medium text-slate-500">Start Date</dt>
          <dd>{formatDate(project.startDate)}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="font-medium text-slate-500">Location</dt>
          <dd className="text-right">{project.location}</dd>
        </div>
      </dl>
      <p className="mt-4 text-sm font-semibold text-orange-700 transition group-hover:text-orange-800">
        Open DPR Form
      </p>
    </button>
  )
}

export default ProjectCard
