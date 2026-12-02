import { APK_URL } from '../config.js'

const SPEC = [
  ['Version', 'v1.0.0'],
  ['Package', 'com.sayhere.app'],
  ['File type', '.apk'],
  ['Requires', 'Android 8.0+'],
]

export default function Download() {
  return (
    <section id="download">
      <div className="wrap dl">
        <div className="card">
          <h2 style={{ fontSize: '1.9rem' }}>Get Sayhere for Android</h2>
          <dl className="spec">
            {SPEC.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <a className="btn pri" href={APK_URL}>Download Sayhere.apk</a>
        </div>

        <div id="install">
          <h2 style={{ fontSize: '1.9rem', marginBottom: '1.4rem' }}>Install in 3 steps</h2>
          <ol className="steps">
            <li><p>Tap <strong>Download sayhere.apk</strong> on your Android phone.</p></li>
            <li><p>Open the downloaded file and allow <strong>“Install unknown apps”</strong> for your browser if prompted.</p></li>
            <li><p>Tap <strong>Install</strong>, create your unique <span className="mono">@username</span>, and start journaling.</p></li>
          </ol>
        </div>
      </div>
    </section>
  )
}
