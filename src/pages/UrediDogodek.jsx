import { useParams } from 'react-router'
import NaslovStrani from '../components/NaslovStrani.jsx'
import ObrazecDogodka from '../components/ObrazecDogodka.jsx'
import Obvestilo from '../components/Obvestilo.jsx'
import Gumb from '../components/Gumb.jsx'
import { dogodki } from '../data/dogodki.js'

// Urejanje obstoječega dogodka: /dogodki/:id/uredi
function UrediDogodek() {
  const { id } = useParams()
  const dogodek = dogodki.find((zapis) => String(zapis.id) === id)

  if (!dogodek) {
    return (
      <>
        <title>Dogodek ne obstaja – Ritem</title>
        <NaslovStrani naslov="Dogodka ni mogoče urediti" />
        <div className="vsebnik sklad">
          <Obvestilo vrsta="napaka" naslov={`Dogodek z oznako »${id}« ne obstaja.`}>
            <p>Vrni se na seznam in izberi drug dogodek.</p>
          </Obvestilo>
          <Gumb to="/dogodki" vrsta="sekundarni">
            ← Nazaj na seznam
          </Gumb>
        </div>
      </>
    )
  }

  // Podatke dogodka pretvorimo v obliko, ki jo pričakujejo vnosna polja.
  const zacetneVrednosti = {
    naziv: dogodek.naziv,
    vrsta: dogodek.vrsta,
    zvrst: dogodek.zvrst,
    regija: dogodek.regija,
    kraj: dogodek.kraj,
    prizorisce: dogodek.prizorisce,
    datum: dogodek.datum,
    ura: dogodek.ura,
    cena: String(dogodek.cena),
    slika: '',
    izvajalci: dogodek.izvajalci.join(', '),
    opis: dogodek.opis,
  }

  return (
    <>
      <title>{`Uredi: ${dogodek.naziv} – Ritem`}</title>
      <NaslovStrani naslov={`Uredi: ${dogodek.naziv}`} podnaslov="Spremeni podatke o dogodku in shrani spremembe." />
      <div className="vsebnik">
        <ObrazecDogodka
          key={dogodek.id}
          zacetneVrednosti={zacetneVrednosti}
          urejanje
          povezavaPreklici={`/dogodki/${dogodek.id}`}
        />
      </div>
    </>
  )
}

export default UrediDogodek
