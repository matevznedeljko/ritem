import { useSearchParams } from 'react-router'
import NaslovStrani from '../components/NaslovStrani.jsx'
import FilterDogodkov from '../components/FilterDogodkov.jsx'
import KarticaDogodka from '../components/KarticaDogodka.jsx'
import Obvestilo from '../components/Obvestilo.jsx'
import Gumb from '../components/Gumb.jsx'
import { dogodki, zvrsti } from '../data/dogodki.js'
import { imenaRegij, krajiVRegiji, regijaKraja } from '../data/regije.js'
import { razvrstiPoDatumu } from '../utils/oblikovanje.js'

const razvrsceniDogodki = razvrstiPoDatumu(dogodki)

function prestej(lastnost, vrednost) {
  return dogodki.filter((dogodek) => dogodek[lastnost] === vrednost).length
}

// Možnosti za izbiro regije, npr. "Gorenjska (3)".
const moznostiRegij = imenaRegij.map((regija) => ({
  vrednost: regija,
  oznaka: `${regija} (${prestej('regija', regija)})`,
}))

// Stran s seznamom vseh dogodkov. Filtri so shranjeni v naslovu (?regija=Gorenjska&kraj=Bled),
// zato jih je mogoče deliti s povezavo. Po povezavi z bazo bo filtriranje
// potekalo na strežniku.
function SeznamDogodkov() {
  const [parametri, setParametri] = useSearchParams()
  const iskanje = parametri.get('iskanje') ?? ''
  const kraj = parametri.get('kraj') ?? ''
  // Če je v naslovu samo kraj, regijo določimo iz kraja.
  const regija = parametri.get('regija') ?? regijaKraja(kraj)
  const zvrst = parametri.get('zvrst') ?? ''

  const moznostiKrajev = krajiVRegiji(regija).map((imeKraja) => ({
    vrednost: imeKraja,
    oznaka: `${imeKraja} (${prestej('kraj', imeKraja)})`,
  }))

  function spremeniFilter(kljuc, vrednost) {
    const novi = new URLSearchParams(parametri)
    if (vrednost) {
      novi.set(kljuc, vrednost)
    } else {
      novi.delete(kljuc)
    }
    // Ob menjavi regije izbrani kraj ne velja več.
    if (kljuc === 'regija') novi.delete('kraj')
    // Kraj vedno shranimo skupaj z regijo.
    if (kljuc === 'kraj' && regija) novi.set('regija', regija)
    setParametri(novi, { replace: true })
  }

  function ponastaviFiltre() {
    setParametri({}, { replace: true })
  }

  const iskalniNiz = iskanje.trim().toLocaleLowerCase('sl')
  const filtrirani = razvrsceniDogodki.filter((dogodek) => {
    const ujemaIskanje =
      !iskalniNiz ||
      dogodek.naziv.toLocaleLowerCase('sl').includes(iskalniNiz) ||
      dogodek.izvajalci.some((izvajalec) => izvajalec.toLocaleLowerCase('sl').includes(iskalniNiz))
    const ujemaRegija = !regija || dogodek.regija === regija
    const ujemaKraj = !kraj || dogodek.kraj === kraj
    const ujemaZvrst = !zvrst || dogodek.zvrst === zvrst
    return ujemaIskanje && ujemaRegija && ujemaKraj && ujemaZvrst
  })

  return (
    <>
      <title>Dogodki – Ritem</title>
      <NaslovStrani
        naslov="Vsi dogodki"
        podnaslov="Festivali in koncerti po Sloveniji, razvrščeni po datumu. Izberi regijo, ki jo lahko obiščeš, nato še kraj in zvrst."
      >
        <Gumb to="/dodaj-dogodek">+ Dodaj dogodek</Gumb>
      </NaslovStrani>

      <div className="vsebnik">
        <FilterDogodkov
          iskanje={iskanje}
          regija={regija}
          kraj={kraj}
          zvrst={zvrst}
          moznostiRegij={moznostiRegij}
          moznostiKrajev={moznostiKrajev}
          zvrsti={zvrsti}
          onSprememba={spremeniFilter}
          onPonastavi={ponastaviFiltre}
        />

        <p className="stevilo-zadetkov" role="status">
          Najdenih dogodkov: <strong>{filtrirani.length}</strong>
          {regija && ` · ${kraj || regija}`}
        </p>

        {filtrirani.length > 0 ? (
          <ul className="mreza-kartic">
            {filtrirani.map((dogodek) => (
              <li key={dogodek.id}>
                <KarticaDogodka dogodek={dogodek} />
              </li>
            ))}
          </ul>
        ) : (
          <Obvestilo naslov="Ni zadetkov">
            <p>
              {kraj
                ? `V kraju ${kraj} trenutno ni dogodkov, ki bi ustrezali izbranim filtrom. Poskusi z drugim krajem v regiji ali počisti filtre.`
                : 'Nobeden od dogodkov ne ustreza izbranim filtrom. Poskusi z drugim iskalnim nizom ali počisti filtre.'}
            </p>
          </Obvestilo>
        )}
      </div>
    </>
  )
}

export default SeznamDogodkov
