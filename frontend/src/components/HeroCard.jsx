import { heroCard } from '../data/portfolio'
import './HeroCard.css'

/** Renders one JSON value (string or array of strings) with syntax colouring. */
function JsonValue({ value }) {
  if (Array.isArray(value)) {
    return (
      <>
        <span className="json__punct">[</span>
        {value.map((item, index) => (
          <span key={item}>
            <span className="json__string">&quot;{item}&quot;</span>
            {index < value.length - 1 && <span className="json__punct">, </span>}
          </span>
        ))}
        <span className="json__punct">]</span>
      </>
    )
  }
  return <span className="json__string">&quot;{value}&quot;</span>
}

/**
 * The hero's "developer card": the profile as a JSON document.
 * The content comes from `heroCard` in data/portfolio.js and is plain text,
 * so screen readers can read it like any other content.
 */
function HeroCard() {
  const entries = Object.entries(heroCard)

  return (
    <figure className="hero-card reveal" aria-label="Developer profile as JSON">
      <figcaption className="hero-card__bar">
        <span className="hero-card__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="hero-card__file">ganesh.json</span>
      </figcaption>

      <pre className="hero-card__code">
        <code>
          <span className="json__punct">{'{'}</span>
          {entries.map(([key, value], index) => (
            <span key={key} className="json__line">
              <span className="json__key">&quot;{key}&quot;</span>
              <span className="json__punct">: </span>
              <JsonValue value={value} />
              {index < entries.length - 1 && <span className="json__punct">,</span>}
            </span>
          ))}
          <span className="json__punct">{'}'}</span>
        </code>
      </pre>
    </figure>
  )
}

export default HeroCard
