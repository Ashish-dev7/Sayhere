import { THEMES } from '../data.js'

export default function ThemeShowcase({ themeIndex, onChange }) {
  const [name, , , , , tagline] = THEMES[themeIndex]

  return (
    <section id="themes">
      <div className="wrap themes">
        <div>
          <h2>Five calm themes. Pick the one that feels like you.</h2>
          <p className="lede" style={{ marginTop: '.8rem' }}>
            Tap a theme and watch this whole page change with it.
          </p>
          <div className="pills" role="group" aria-label="Choose a theme">
            {THEMES.map((t, i) => (
              <button
                key={t[0]}
                type="button"
                className="pill"
                aria-pressed={i === themeIndex}
                onClick={() => onChange(i)}
              >
                <i style={{ background: t[2] }} />
                {t[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="demo" aria-live="polite">
          <div className="row">
            <span className="chip on">Today</span>
            <span className="chip">Calendar</span>
            <span className="chip">Letters</span>
          </div>
          <div className="entry">
            “I don’t have to explain today to anyone. I only have to be honest with myself.”
          </div>
          <div className="row">
            <span className="chip">Peaceful</span>
            <span className="chip on">Reflective</span>
            <span className="chip">Hopeful</span>
          </div>
          <span className="btn pri" style={{ pointerEvents: 'none' }}>Save entry</span>
          <p className="note">{name} · {tagline}</p>
        </div>
      </div>
    </section>
  )
}
