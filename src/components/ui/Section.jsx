export function Section({ id, title, children }) {
  return (
    <section className="section container" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  )
}
