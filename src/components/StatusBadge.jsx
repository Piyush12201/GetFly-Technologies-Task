const badgeClasses = {
  Active: 'bg-teal-100 text-teal-800 ring-teal-200',
  Completed: 'bg-indigo-100 text-indigo-800 ring-indigo-200',
  Pending: 'bg-orange-100 text-orange-800 ring-orange-200',
}

const StatusBadge = ({ status }) => {
  const palette = badgeClasses[status] ?? 'bg-slate-100 text-slate-700 ring-slate-300'

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${palette}`}
    >
      {status}
    </span>
  )
}

export default StatusBadge
