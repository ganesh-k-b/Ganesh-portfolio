/**
 * Shared wrapper for every portfolio section: consistent spacing, an eyebrow
 * label, a heading and an optional intro line.
 */
function Section({ id, index, eyebrow, title, intro, children }) {
  const headingId = `${id}-heading`

  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="container">
        <header className="section-header reveal">
          <p className="eyebrow">{`// ${String(index).padStart(2, '0')} — ${eyebrow}`}</p>
          <h2 id={headingId}>{title}</h2>
          {intro && <p className="text-muted">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}

export default Section
