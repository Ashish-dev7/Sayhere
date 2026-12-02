const POINTS = [
  ['Private by default', 'Every entry starts private. Nothing is shared unless you choose to publish it.'],
  ['Zero ad trackers', 'No ads, no tracking SDKs, and we never sell your data.'],
  ['13+ community', 'Zero-tolerance moderation keeps the feed kind and safe.'],
  ['Report & block', 'One tap to report a post or block a person, any time.'],
  ['Delete everything', 'Delete your account and all of its data from inside the app.'],
  ['Pen names only', 'Your real email and identity are never shown to other members.'],
]

export default function Privacy({ onOpen }) {
  return (
    <section id="privacy">
      <div className="wrap">
        <h2>Private by default. Safe by design.</h2>
        <p className="lede" style={{ marginTop: '.8rem' }}>
          Your diary is yours. The community is optional, and looked after.
        </p>
        <div className="grid">
          {POINTS.map(([title, text]) => (
            <article className="card" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <div className="docs">
          <button className="btn sec" onClick={() => onOpen('privacy')}>Privacy Policy</button>
          <button className="btn sec" onClick={() => onOpen('terms')}>Terms of Service</button>
          <button className="btn sec" onClick={() => onOpen('guidelines')}>Community Guidelines</button>
        </div>
      </div>
    </section>
  )
}
