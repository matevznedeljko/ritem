import { Link } from 'react-router'
import './Gumb.css'

// Ponovno uporaben gumb. Če dobi prop "to", se izriše kot povezava (Link),
// sicer kot običajen <button>. Vsebino gumba prejme prek children.
function Gumb({
  children,
  to,
  vrsta = 'primarni',
  velikost = 'srednji',
  polnaSirina = false,
  type = 'button',
  className = '',
  ...ostalo
}) {
  const razredi = [
    'gumb',
    `gumb--${vrsta}`,
    `gumb--${velikost}`,
    polnaSirina && 'gumb--polna-sirina',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  if (to) {
    return (
      <Link to={to} className={razredi} {...ostalo}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} className={razredi} {...ostalo}>
      {children}
    </button>
  )
}

export default Gumb
