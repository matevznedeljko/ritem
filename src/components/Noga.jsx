import { Link } from 'react-router'
import Logotip from './Logotip.jsx'
import './Noga.css'

const leto = new Date().getFullYear()

function Noga() {
  return (
    <footer className="noga">
      <div className="vsebnik noga__vsebnik">
        <div className="noga__opis">
          <Logotip />
          <p>Vse o festivalih in koncertih po Sloveniji na enem mestu.</p>
        </div>

        <nav aria-label="Povezave v nogi">
          <ul className="noga__povezave">
            <li>
              <Link to="/dogodki">Vsi dogodki</Link>
            </li>
            <li>
              <Link to="/dodaj-dogodek">Dodaj dogodek</Link>
            </li>
            <li>
              <Link to="/prijava">Prijava</Link>
            </li>
          </ul>
        </nav>

        <p className="noga__avtorske">
          © {leto} Ritem · Šolski projekt pri predmetu Spletne aplikacije. Izvajalci so resnični, dogodki pa so izmišljeni (testni podatki).
        </p>
      </div>
    </footer>
  )
}

export default Noga
