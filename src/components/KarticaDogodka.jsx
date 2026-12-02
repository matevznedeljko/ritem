import { Link } from 'react-router'
import Znacka from './Znacka.jsx'
import { formatirajCeno, formatirajDatum } from '../utils/oblikovanje.js'
import './KarticaDogodka.css'

// Ponovno uporabna kartica, ki prikaže povzetek enega dogodka.
// Podatke prejme prek propa "dogodek".
function KarticaDogodka({ dogodek }) {
  const { id, naziv, vrsta, zvrst, kraj, regija, datum, cena, slika, opis } = dogodek

  return (
    <article className="kartica">
      <img
        className="kartica__slika"
        src={slika}
        alt={`Plakat dogodka ${naziv}`}
        width="400"
        height="250"
        loading="lazy"
      />
      <div className="kartica__vsebina">
        <div className="kartica__znacke">
          <Znacka besedilo={zvrst} poudarjena />
          <Znacka besedilo={vrsta} />
        </div>
        <h3 className="kartica__naslov">
          <Link to={`/dogodki/${id}`} className="kartica__povezava">
            {naziv}
          </Link>
        </h3>
        <p className="kartica__podatki">
          <time dateTime={datum}>{formatirajDatum(datum)}</time>
          <span aria-hidden="true"> · </span>
          <span>
            {kraj}, {regija}
          </span>
        </p>
        <p className="kartica__opis">{opis}</p>
        <p className="kartica__cena">{formatirajCeno(cena)}</p>
      </div>
    </article>
  )
}

export default KarticaDogodka
