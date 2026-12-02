import { Link } from 'react-router'
import './Logotip.css'

function Logotip() {
  return (
    <Link to="/" className="logotip" aria-label="Ritem – na domačo stran">
      <svg className="logotip__ikona" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <rect x="4" y="13" width="4" height="10" rx="2" fill="#ff4f81" />
        <rect x="10" y="7" width="4" height="22" rx="2" fill="#ff6f6a" />
        <rect x="16" y="3" width="4" height="26" rx="2" fill="#ff9455" />
        <rect x="22" y="10" width="4" height="14" rx="2" fill="#ffb547" />
      </svg>
      <span className="logotip__besedilo">Ritem</span>
    </Link>
  )
}

export default Logotip
