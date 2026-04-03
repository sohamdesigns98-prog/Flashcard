function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
          {eyebrow}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950">{title}</h2>
        <p className="text-base leading-7 text-slate-600">{description}</p>
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

export default SectionHeading
