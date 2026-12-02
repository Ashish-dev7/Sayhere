const Icon = ({ children }) => (
  <span className="ico">
    <svg viewBox="0 0 24 24" aria-hidden="true">{children}</svg>
  </span>
)

const FEATURES = [
  {
    title: 'Private Diary & Photos',
    text: 'Offline-first SQLite journaling with cloud backup synced only to your account.',
    icon: (<><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M9 9h6M9 13h4" /></>),
  },
  {
    title: 'Unsent Letters',
    text: 'Write letters you never plan to send — kept strictly private on your device.',
    icon: (<><rect x="3" y="6" width="18" height="13" rx="3" /><path d="m4 8 8 6 8-6" /></>),
  },
  {
    title: 'Mood Check-ins & Calendar',
    text: 'Track daily moods — Peaceful, Grateful, Hopeful, Reflective, Joyful, Melancholy, Anxious — with a visual calendar and mood trends.',
    icon: (<><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 3v4M16 3v4M3 10h18" /><circle cx="12" cy="15" r="2" /></>),
  },
  {
    title: 'Share as @username or Anonymous',
    text: 'Publish reflections to the Community feed under your unique pen-name, or anonymously.',
    icon: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></>),
  },
  {
    title: 'Pen-Name Direct Messages & Follows',
    text: 'Connect gently with fellow writers without ever exposing your real email or identity.',
    icon: <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />,
  },
  {
    title: 'Daily Gentle Reminders & App Lock',
    text: 'Optional bedtime journaling reminders and privacy toggles, so the app works on your terms.',
    icon: (<><path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15z" /><path d="M10 21h4" /></>),
  },
]

export default function Features() {
  return (
    <section id="features">
      <div className="wrap">
        <h2>Everything you need to feel, write, and be heard</h2>
        <p className="lede" style={{ marginTop: '.8rem' }}>Private by default. Social only by choice.</p>
        <div className="grid">
          {FEATURES.map((f) => (
            <article className="card" key={f.title}>
              <Icon>{f.icon}</Icon>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
