import { useState } from 'react'
import VnosnoPolje from './VnosnoPolje.jsx'
import IzbirnoPolje from './IzbirnoPolje.jsx'
import Gumb from './Gumb.jsx'
import Obvestilo from './Obvestilo.jsx'
import { vrsteDogodkov, zvrsti } from '../data/dogodki.js'
import { imenaRegij, krajiVRegiji } from '../data/regije.js'
import { fokusirajPrvoNapako, validirajDogodek } from '../utils/validacija.js'
import './ObrazecDogodka.css'

const prazenDogodek = {
  naziv: '',
  vrsta: '',
  zvrst: '',
  regija: '',
  kraj: '',
  prizorisce: '',
  datum: '',
  ura: '',
  cena: '',
  slika: '',
  izvajalci: '',
  opis: '',
}

// Obrazec za dodajanje in urejanje dogodka.
// Podatki se zaenkrat še ne shranjujejo – to bo mogoče po povezavi z bazo.
function ObrazecDogodka({ zacetneVrednosti = prazenDogodek, urejanje = false, povezavaPreklici }) {
  const [vrednosti, setVrednosti] = useState(zacetneVrednosti)
  const [napake, setNapake] = useState({})
  const [stanje, setStanje] = useState(null)

  function obSpremembi(dogodek) {
    const { name, value } = dogodek.target
    setVrednosti((prej) => {
      const nove = { ...prej, [name]: value }
      // Ob menjavi regije mora uporabnik kraj izbrati znova.
      if (name === 'regija') nove.kraj = ''
      return nove
    })
    // Napaka pri polju izgine, ko ga uporabnik popravlja.
    if (napake[name]) {
      setNapake((prej) => ({ ...prej, [name]: undefined }))
    }
  }

  function obOddaji(dogodek) {
    dogodek.preventDefault()
    const noveNapake = validirajDogodek(vrednosti)
    setNapake(noveNapake)

    if (Object.keys(noveNapake).length > 0) {
      setStanje('napaka')
      fokusirajPrvoNapako(noveNapake)
    } else {
      setStanje('uspeh')
    }
  }

  return (
    <form className="obrazec-dogodka" onSubmit={obOddaji} noValidate>
      <div className="obrazec-dogodka__sporocilo" aria-live="polite">
        {stanje === 'napaka' && (
          <Obvestilo vrsta="napaka" naslov="Obrazec vsebuje napake">
            <p>Popravi označena polja in poskusi znova.</p>
          </Obvestilo>
        )}
        {stanje === 'uspeh' && (
          <Obvestilo vrsta="uspeh" naslov={urejanje ? 'Spremembe so pripravljene' : 'Dogodek je pripravljen'}>
            <p>Podatki so pravilni. Shranjevanje bo delovalo, ko bo aplikacija povezana z bazo.</p>
          </Obvestilo>
        )}
      </div>

      <fieldset className="obrazec-dogodka__sklop">
        <legend>Osnovni podatki</legend>
        <div className="obrazec-dogodka__mreza">
          <div className="obrazec-dogodka__siroko">
            <VnosnoPolje
              id="naziv"
              oznaka="Naziv dogodka"
              obvezno
              value={vrednosti.naziv}
              onChange={obSpremembi}
              napaka={napake.naziv}
              placeholder="npr. Poletni jazz večer"
            />
          </div>
          <IzbirnoPolje
            id="vrsta"
            oznaka="Vrsta dogodka"
            obvezno
            prazna="Izberi vrsto"
            moznosti={vrsteDogodkov}
            value={vrednosti.vrsta}
            onChange={obSpremembi}
            napaka={napake.vrsta}
          />
          <IzbirnoPolje
            id="zvrst"
            oznaka="Glasbena zvrst"
            obvezno
            prazna="Izberi zvrst"
            moznosti={zvrsti}
            value={vrednosti.zvrst}
            onChange={obSpremembi}
            napaka={napake.zvrst}
          />
        </div>
      </fieldset>

      <fieldset className="obrazec-dogodka__sklop">
        <legend>Kraj in čas</legend>
        <div className="obrazec-dogodka__mreza">
          <IzbirnoPolje
            id="regija"
            oznaka="Regija"
            obvezno
            prazna="Izberi regijo"
            moznosti={imenaRegij}
            value={vrednosti.regija}
            onChange={obSpremembi}
            napaka={napake.regija}
          />
          <IzbirnoPolje
            id="kraj"
            oznaka="Kraj"
            obvezno
            prazna={vrednosti.regija ? 'Izberi kraj' : 'Najprej izberi regijo'}
            moznosti={krajiVRegiji(vrednosti.regija)}
            value={vrednosti.kraj}
            disabled={!vrednosti.regija}
            onChange={obSpremembi}
            napaka={napake.kraj}
          />
          <VnosnoPolje
            id="prizorisce"
            oznaka="Prizorišče"
            obvezno
            value={vrednosti.prizorisce}
            onChange={obSpremembi}
            napaka={napake.prizorisce}
            placeholder="npr. Mestni trg"
          />
          <VnosnoPolje
            id="datum"
            oznaka="Datum"
            type="date"
            obvezno
            value={vrednosti.datum}
            onChange={obSpremembi}
            napaka={napake.datum}
          />
          <VnosnoPolje
            id="ura"
            oznaka="Ura začetka"
            type="time"
            obvezno
            value={vrednosti.ura}
            onChange={obSpremembi}
            napaka={napake.ura}
          />
          <VnosnoPolje
            id="cena"
            oznaka="Cena vstopnice (€)"
            type="number"
            min="0"
            step="0.5"
            inputMode="decimal"
            obvezno
            value={vrednosti.cena}
            onChange={obSpremembi}
            napaka={napake.cena}
            namig="Za brezplačen dogodek vpiši 0."
          />
        </div>
      </fieldset>

      <fieldset className="obrazec-dogodka__sklop">
        <legend>Program in opis</legend>
        <div className="obrazec-dogodka__mreza">
          <div className="obrazec-dogodka__siroko">
            <VnosnoPolje
              id="izvajalci"
              oznaka="Izvajalci"
              obvezno
              value={vrednosti.izvajalci}
              onChange={obSpremembi}
              napaka={napake.izvajalci}
              namig="Več izvajalcev loči z vejico."
              placeholder="npr. Siddharta, Joker Out"
            />
          </div>
          <div className="obrazec-dogodka__siroko">
            <VnosnoPolje
              id="slika"
              oznaka="Povezava do fotografije"
              type="url"
              value={vrednosti.slika}
              onChange={obSpremembi}
              napaka={napake.slika}
              namig={
                urejanje
                  ? 'Neobvezno. Če polje pustiš prazno, ostane trenutna fotografija.'
                  : 'Neobvezno. Če polje pustiš prazno, se uporabi privzeta fotografija.'
              }
              placeholder="https://…"
            />
          </div>
          <div className="obrazec-dogodka__siroko">
            <VnosnoPolje
              id="opis"
              oznaka="Opis dogodka"
              vecvrsticno
              obvezno
              value={vrednosti.opis}
              onChange={obSpremembi}
              napaka={napake.opis}
              namig="Vsaj 20 znakov."
            />
          </div>
        </div>
      </fieldset>

      <div className="obrazec-dogodka__gumbi">
        <Gumb type="submit">{urejanje ? 'Shrani spremembe' : 'Dodaj dogodek'}</Gumb>
        <Gumb to={povezavaPreklici} vrsta="sekundarni">
          Prekliči
        </Gumb>
      </div>
    </form>
  )
}

export default ObrazecDogodka
