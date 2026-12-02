import { Link } from 'react-router'
import Gumb from '../components/Gumb.jsx'
import KarticaDogodka from '../components/KarticaDogodka.jsx'
import { dogodki, kraji, zvrsti } from '../data/dogodki.js'
import { razvrstiPoDatumu } from '../utils/oblikovanje.js'
import './DomacaStran.css'

const prihajajoci = razvrstiPoDatumu(dogodki).slice(0, 3)

const statistika = [
  { vrednost: dogodki.length, oznaka: 'dogodkov' },
  { vrednost: zvrsti.length, oznaka: 'glasbenih zvrsti' },
  { vrednost: kraji.length, oznaka: 'krajev' },
]

function DomacaStran() {
  return (
    <>
      <title>Ritem – festivali in koncerti po Sloveniji</title>

      <section className="uvod" aria-labelledby="uvod-naslov">
        <div className="vsebnik uvod__vsebnik">
          <p className="uvod__nadnaslov">Festivali · koncerti · Slovenija</p>
          <h1 id="uvod-naslov" className="uvod__naslov">
            Ujemi <span className="uvod__poudarek">ritem</span> svojega mesta
          </h1>
          <p className="uvod__besedilo">
            Ritem zbira festivale in koncerte od Pirana do Maribora. Poišči dogodek po zvrsti ali kraju, preveri
            program in nikoli več ne zamudi nastopa svoje najljubše skupine.
          </p>
          <div className="uvod__gumbi">
            <Gumb to="/dogodki" velikost="velik">
              Razišči dogodke
            </Gumb>
            <Gumb to="/dodaj-dogodek" vrsta="sekundarni" velikost="velik">
              Dodaj dogodek
            </Gumb>
          </div>

          <ul className="uvod__statistika">
            {statistika.map((podatek) => (
              <li key={podatek.oznaka}>
                <strong>{podatek.vrednost}</strong> {podatek.oznaka}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="odsek" aria-labelledby="prihajajoci-naslov">
        <div className="vsebnik">
          <div className="odsek__glava">
            <h2 id="prihajajoci-naslov" className="odsek__naslov">
              Prihajajoči dogodki
            </h2>
            <Link to="/dogodki">Vsi dogodki →</Link>
          </div>
          <ul className="mreza-kartic">
            {prihajajoci.map((dogodek) => (
              <li key={dogodek.id}>
                <KarticaDogodka dogodek={dogodek} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="odsek" aria-labelledby="zvrsti-naslov">
        <div className="vsebnik">
          <h2 id="zvrsti-naslov" className="odsek__naslov zvrsti__naslov">
            Brskaj po zvrsteh
          </h2>
          <ul className="zvrsti">
            {zvrsti.map((zvrst) => (
              <li key={zvrst}>
                <Link to={`/dogodki?zvrst=${encodeURIComponent(zvrst)}`} className="zvrsti__povezava">
                  {zvrst}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="odsek" aria-labelledby="organizator-naslov">
        <div className="vsebnik">
          <div className="poziv">
            <div>
              <h2 id="organizator-naslov" className="poziv__naslov">
                Organiziraš koncert ali festival?
              </h2>
              <p className="poziv__besedilo">
                Ustvari račun in dodaj svoj dogodek, da ga bodo obiskovalci lažje našli.
              </p>
            </div>
            <Gumb to="/registracija">Ustvari račun</Gumb>
          </div>
        </div>
      </section>
    </>
  )
}

export default DomacaStran
