const PageHeader = ({ title, description, actions }) => {
  return (
    <header className="hero-strip flex flex-col gap-4 p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-100">Construction Field</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-50">{title}</h1>
          <p className="mt-1.5 max-w-xl text-sm text-slate-100/90">{description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="metric-pill">Live Field Updates</span>
          <span className="metric-pill">Site-Ready Reports</span>
        </div>
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </header>
  )
}

export default PageHeader
