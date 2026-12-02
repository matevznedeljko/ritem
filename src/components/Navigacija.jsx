import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router'
import './Navigacija.css'

const povezave = [
  { pot: '/', oznaka: 'Domov' },
  { pot: '/dogodki', oznaka: 'Dogodki' },
  { pot: '/dodaj-dogodek', oznaka: 'Dodaj dogodek' },
  { pot: '/prijava', oznaka: 'Prijava' },
  { pot: '/registracija', oznaka: 'Registracija', poudarjena: true },
]

// Glavna navigacija. Na telefonu je skrita v meniju, ki ga odpre hamburger gumb.
function Navigacija() {
  const [odprto, setOdprto] = useState(false)
  const gumbRef = useRef(null)

  // Meni zapremo s tipko Escape in fokus vrnemo na gumb.
  useEffect(() => {
    if (!odprto) return

    function obTipki(dogodek) {
      if (dogodek.key === 'Escape') {
        setOdprto(false)
        gumbRef.current?.focus()
      }
    }

    document.addEventListener('keydown', obTipki)
    return () => document.removeEventListener('keydown', obTipki)
  }, [odprto])

  function zapriMeni() {
    setOdprto(false)
  }

  return (
    <nav className="navigacija" aria-label="Glavna navigacija">
      <button
        ref={gumbRef}
        type="button"
        className="navigacija__gumb"
        aria-expanded={odprto}
        aria-controls="glavni-meni"
        onClick={() => setOdprto((prej) => !prej)}
      >
        <span className="sr-only">{odprto ? 'Zapri meni' : 'Odpri meni'}</span>
        <span className="navigacija__crte" aria-hidden="true" />
      </button>

      <ul id="glavni-meni" className={`navigacija__seznam ${odprto ? 'navigacija__seznam--odprt' : ''}`}>
        {povezave.map((povezava) => (
          <li key={povezava.pot}>
            <NavLink
              to={povezava.pot}
              end={povezava.pot === '/'}
              onClick={zapriMeni}
              className={`navigacija__povezava ${povezava.poudarjena ? 'navigacija__povezava--poudarjena' : ''}`}
            >
              {povezava.oznaka}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigacija
