import { Link } from 'react-router'
import './Logotip.css'

function Logotip() {
  return (
    <Link to="/" className="logotip" aria-label="Ritem – na domačo stran">
      <svg className="logotip__ikona" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <g fill="currentColor">
          <rect x="4" y="13" width="4" height="10" rx="2" />
          <rect x="10" y="7" width="4" height="22" rx="2" />
          <rect x="16" y="3" width="4" height="26" rx="2" />
          <rect x="22" y="10" width="4" height="14" rx="2" />
        </g>
      </svg>
      <span className="logotip__besedilo">Ritem</span>
    </Link>
  )
}

export default Logotip
