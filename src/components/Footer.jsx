import logo from '../assets/logo.png'
import { SUPPORT_EMAIL } from '../config.js'

export default function Footer({ onOpen }) {
  return (
    <footer>
      <div className="wrap">
        <div>
          <img src={logo} width="40" height="40" alt="Sayhere logo"
               style={{ display: 'block', marginBottom: '.6rem', borderRadius: 12 }} />
          <div>
            © {new Date().getFullYear()} Sayhere. All rights reserved.<br />
            Support: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </div>
        </div>
        <nav aria-label="Legal">
          <button onClick={() => onOpen('privacy')}>Privacy Policy</button>
          <button onClick={() => onOpen('terms')}>Terms &amp; Conditions</button>
          <button onClick={() => onOpen('guidelines')}>Community Guidelines</button>
        </nav>
      </div>
    </footer>
  )
}
