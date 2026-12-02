import { useState } from 'react'
import { Link } from 'react-router'
import OkvirObrazca from '../components/OkvirObrazca.jsx'
import VnosnoPolje from '../components/VnosnoPolje.jsx'
import PotrditvenoPolje from '../components/PotrditvenoPolje.jsx'
import Gumb from '../components/Gumb.jsx'
import Obvestilo from '../components/Obvestilo.jsx'
import { fokusirajPrvoNapako, validirajRegistracijo } from '../utils/validacija.js'

const zacetneVrednosti = { ime: '', eposta: '', geslo: '', ponovitevGesla: '', pogoji: false }

function Registracija() {
  const [vrednosti, setVrednosti] = useState(zacetneVrednosti)
  const [napake, setNapake] = useState({})
  const [stanje, setStanje] = useState(null)

  function obSpremembi(dogodek) {
    const { name, value, type, checked } = dogodek.target
    setVrednosti((prej) => ({ ...prej, [name]: type === 'checkbox' ? checked : value }))
    if (napake[name]) setNapake((prej) => ({ ...prej, [name]: undefined }))
  }

  function obOddaji(dogodek) {
    dogodek.preventDefault()
    const noveNapake = validirajRegistracijo(vrednosti)
    setNapake(noveNapake)
    if (Object.keys(noveNapake).length > 0) {
      setStanje('napaka')
      fokusirajPrvoNapako(noveNapake)
    } else {
      setStanje('uspeh')
    }
  }

  return (
    <>
      <title>Registracija – Ritem</title>
      <OkvirObrazca
        naslov="Registracija"
        opis="Ustvari račun in deli svoje dogodke z obiskovalci."
        noga={
          <p>
            Že imaš račun? <Link to="/prijava">Prijavi se</Link>
          </p>
        }
      >
        <form className="kratek-obrazec" onSubmit={obOddaji} noValidate>
          <div aria-live="polite">
            {stanje === 'napaka' && (
              <Obvestilo vrsta="napaka" naslov="Registracija ni uspela">
                <p>Popravi označena polja.</p>
              </Obvestilo>
            )}
            {stanje === 'uspeh' && (
              <Obvestilo vrsta="uspeh" naslov="Podatki so pravilni">
                <p>Račun bo ustvarjen, ko bo aplikacija povezana z bazo.</p>
              </Obvestilo>
            )}
          </div>

          <VnosnoPolje
            id="ime"
            oznaka="Ime in priimek"
            autoComplete="name"
            obvezno
            value={vrednosti.ime}
            onChange={obSpremembi}
            napaka={napake.ime}
          />
          <VnosnoPolje
            id="eposta"
            oznaka="E-pošta"
            type="email"
            autoComplete="email"
            obvezno
            value={vrednosti.eposta}
            onChange={obSpremembi}
            napaka={napake.eposta}
            placeholder="ime@primer.si"
          />
          <VnosnoPolje
            id="geslo"
            oznaka="Geslo"
            type="password"
            autoComplete="new-password"
            obvezno
            value={vrednosti.geslo}
            onChange={obSpremembi}
            napaka={napake.geslo}
            namig="Vsaj 8 znakov."
          />
          <VnosnoPolje
            id="ponovitevGesla"
            oznaka="Ponovi geslo"
            type="password"
            autoComplete="new-password"
            obvezno
            value={vrednosti.ponovitevGesla}
            onChange={obSpremembi}
            napaka={napake.ponovitevGesla}
          />
          <PotrditvenoPolje
            id="pogoji"
            checked={vrednosti.pogoji}
            onChange={obSpremembi}
            napaka={napake.pogoji}
          >
            Strinjam se s pogoji uporabe in varstvom osebnih podatkov.
          </PotrditvenoPolje>

          <Gumb type="submit" polnaSirina>
            Ustvari račun
          </Gumb>
        </form>
      </OkvirObrazca>
    </>
  )
}

export default Registracija
