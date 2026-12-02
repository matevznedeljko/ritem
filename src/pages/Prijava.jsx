import { useState } from 'react'
import { Link } from 'react-router'
import OkvirObrazca from '../components/OkvirObrazca.jsx'
import VnosnoPolje from '../components/VnosnoPolje.jsx'
import PotrditvenoPolje from '../components/PotrditvenoPolje.jsx'
import Gumb from '../components/Gumb.jsx'
import Obvestilo from '../components/Obvestilo.jsx'
import { fokusirajPrvoNapako, validirajPrijavo } from '../utils/validacija.js'

function Prijava() {
  const [vrednosti, setVrednosti] = useState({ eposta: '', geslo: '', zapomni: false })
  const [napake, setNapake] = useState({})
  const [stanje, setStanje] = useState(null)

  function obSpremembi(dogodek) {
    const { name, value, type, checked } = dogodek.target
    setVrednosti((prej) => ({ ...prej, [name]: type === 'checkbox' ? checked : value }))
    if (napake[name]) setNapake((prej) => ({ ...prej, [name]: undefined }))
  }

  function obOddaji(dogodek) {
    dogodek.preventDefault()
    const noveNapake = validirajPrijavo(vrednosti)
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
      <title>Prijava – Ritem</title>
      <OkvirObrazca
        naslov="Prijava"
        opis="Prijavi se, da lahko dodajaš in urejaš dogodke."
        noga={
          <p>
            Še nimaš računa? <Link to="/registracija">Registriraj se</Link>
          </p>
        }
      >
        <form className="kratek-obrazec" onSubmit={obOddaji} noValidate>
          <div aria-live="polite">
            {stanje === 'napaka' && (
              <Obvestilo vrsta="napaka" naslov="Prijava ni uspela">
                <p>Preveri vpisane podatke.</p>
              </Obvestilo>
            )}
            {stanje === 'uspeh' && (
              <Obvestilo vrsta="uspeh" naslov="Podatki so pravilni">
                <p>Prijava bo delovala, ko bo aplikacija povezana z bazo.</p>
              </Obvestilo>
            )}
          </div>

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
            autoComplete="current-password"
            obvezno
            value={vrednosti.geslo}
            onChange={obSpremembi}
            napaka={napake.geslo}
          />

          <PotrditvenoPolje id="zapomni" checked={vrednosti.zapomni} onChange={obSpremembi}>
            Zapomni si me
          </PotrditvenoPolje>

          <Gumb type="submit" polnaSirina>
            Prijava
          </Gumb>
        </form>
      </OkvirObrazca>
    </>
  )
}

export default Prijava
