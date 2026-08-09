export default function PagePlaceholder({ title, note }) {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-2 text-center">
      <h1 className="font-display text-3xl font-medium text-brand-forest">{title}</h1>
      <p className="text-sm text-brand-muted">
        {note || 'This page is a placeholder and will be built in a later step.'}
      </p>
    </div>
  )
}
