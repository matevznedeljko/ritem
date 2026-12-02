import Gumb from '../components/Gumb.jsx'
import './NiNajdeno.css'

// Stran 404 za neobstoječe naslove.
function NiNajdeno() {
  return (
    <>
      <title>Stran ne obstaja – Ritem</title>
      <section className="vsebnik ni-najdeno" aria-labelledby="ni-najdeno-naslov">
        <p className="ni-najdeno__koda" aria-hidden="true">
          404
        </p>
        <h1 id="ni-najdeno-naslov" className="ni-najdeno__naslov">
          Ta stran je utihnila
        </h1>
        <p className="ni-najdeno__besedilo">
          Strani, ki jo iščeš, ni mogoče najti. Morda je bila odstranjena ali pa je naslov napačno vpisan.
        </p>
        <div className="ni-najdeno__gumbi">
          <Gumb to="/">Na domačo stran</Gumb>
          <Gumb to="/dogodki" vrsta="sekundarni">
            Poglej dogodke
          </Gumb>
        </div>
      </section>
    </>
  )
}

export default NiNajdeno
