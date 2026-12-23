import { Link, useParams } from 'react-router'
import Gumb from '../components/Gumb.jsx'
import Znacka from '../components/Znacka.jsx'
import Obvestilo from '../components/Obvestilo.jsx'
import KarticaDogodka from '../components/KarticaDogodka.jsx'
import { dogodki } from '../data/dogodki.js'
import { formatirajCeno, formatirajDatum } from '../utils/oblikovanje.js'
import './PodrobnostiDogodka.css'

// Stran s podrobnostmi enega dogodka. Pot je dinamična: /dogodki/:id
function PodrobnostiDogodka() {
  const { id } = useParams()
  const dogodek = dogodki.find((zapis) => String(zapis.id) === id)

  if (!dogodek) {
    return (
      <div className="vsebnik podrobnosti__ni-najdeno">
        <title>Dogodek ne obstaja – Ritem</title>
        <h1>Dogodka ni mogoče najti</h1>
        <Obvestilo vrsta="napaka" naslov={`Dogodek z oznako »${id}« ne obstaja.`}>
          <p>Morda je bil izbrisan ali pa je povezava napačna.</p>
        </Obvestilo>
        <Gumb to="/dogodki" vrsta="sekundarni">
          ← Nazaj na seznam dogodkov
        </Gumb>
      </div>
    )
  }

  const podobni = dogodki.filter((zapis) => zapis.zvrst === dogodek.zvrst && zapis.id !== dogodek.id)

  const podatki = [
    { oznaka: 'Datum', vrednost: <time dateTime={dogodek.datum}>{formatirajDatum(dogodek.datum)}</time> },
    { oznaka: 'Začetek', vrednost: `ob ${dogodek.ura}` },
    {
      oznaka: 'Regija',
      vrednost: <Link to={`/dogodki?regija=${encodeURIComponent(dogodek.regija)}`}>{dogodek.regija}</Link>,
    },
    {
      oznaka: 'Kraj',
      vrednost: (
        <Link
          to={`/dogodki?regija=${encodeURIComponent(dogodek.regija)}&kraj=${encodeURIComponent(dogodek.kraj)}`}
        >
          {dogodek.kraj}
        </Link>
      ),
    },
    { oznaka: 'Prizorišče', vrednost: dogodek.prizorisce },
    { oznaka: 'Vstopnina', vrednost: formatirajCeno(dogodek.cena) },
  ]

  return (
    <>
      <title>{`${dogodek.naziv} – Ritem`}</title>
      <div className="vsebnik podrobnosti">
        <nav aria-label="Drobtine" className="drobtine">
          <ol>
            <li>
              <Link to="/">Domov</Link>
            </li>
            <li>
              <Link to="/dogodki">Dogodki</Link>
            </li>
            <li aria-current="page">{dogodek.naziv}</li>
          </ol>
        </nav>

        <article className="podrobnosti__clanek">
          <figure className="podrobnosti__figura">
            <img
              className="podrobnosti__slika"
              src={dogodek.slika}
              alt={dogodek.slikaOpis}
              width="800"
              height="500"
            />
            <figcaption className="podrobnosti__vir">
              {dogodek.slikaOpis}. Foto: <a href={dogodek.slikaVir.povezava}>{dogodek.slikaVir.avtor}</a>,{' '}
              {dogodek.slikaVir.licencaUrl ? (
                <a href={dogodek.slikaVir.licencaUrl}>{dogodek.slikaVir.licenca}</a>
              ) : (
                dogodek.slikaVir.licenca
              )}
              , obrezano
            </figcaption>
          </figure>

          <div className="podrobnosti__glavno">
            <div className="podrobnosti__znacke">
              <Znacka besedilo={dogodek.zvrst} poudarjena />
              <Znacka besedilo={dogodek.vrsta} />
            </div>
            <h1 className="podrobnosti__naslov">{dogodek.naziv}</h1>
            <p className="podrobnosti__opis">{dogodek.opis}</p>

            <dl className="podrobnosti__podatki">
              {podatki.map((podatek) => (
                <div key={podatek.oznaka} className="podrobnosti__podatek">
                  <dt>{podatek.oznaka}</dt>
                  <dd>{podatek.vrednost}</dd>
                </div>
              ))}
            </dl>

            <h2 className="podrobnosti__podnaslov">Nastopajo</h2>
            <ul className="podrobnosti__izvajalci">
              {dogodek.izvajalci.map((izvajalec) => (
                <li key={izvajalec}>{izvajalec}</li>
              ))}
            </ul>

            <div className="podrobnosti__gumbi">
              <Gumb to={`/dogodki/${dogodek.id}/uredi`}>Uredi dogodek</Gumb>
              <Gumb to="/dogodki" vrsta="sekundarni">
                ← Vsi dogodki
              </Gumb>
            </div>
          </div>
        </article>

        {podobni.length > 0 && (
          <section className="odsek" aria-labelledby="podobni-naslov">
            <h2 id="podobni-naslov" className="odsek__naslov podrobnosti__podobni-naslov">
              Podobni dogodki
            </h2>
            <ul className="mreza-kartic">
              {podobni.map((zapis) => (
                <li key={zapis.id}>
                  <KarticaDogodka dogodek={zapis} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  )
}

export default PodrobnostiDogodka
