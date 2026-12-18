export function ExternalLink({ href, children, className }) {
  if (!href) return null
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}<span className="sr-only"> (abre en otra pestaña)</span>
    </a>
  )
}
