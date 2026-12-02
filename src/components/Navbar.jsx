import logo from '../assets/logo.png'

export default function Navbar() {
  return (
    <header>
      <div className="wrap">
        <nav>
          <a className="logo" href="#top" aria-label="Sayhere home">
            <img className="mark" src={logo} width="38" height="38" alt="" />
            Sayhere
          </a>
          <div className="links">
            <a href="#features">Features</a>
            <a href="#themes">Themes</a>
            <a href="#privacy">Privacy</a>
            <a href="#download">Download</a>
            <a className="btn pri" href="#download">Download APK</a>
          </div>
        </nav>
      </div>
    </header>
  )
}
