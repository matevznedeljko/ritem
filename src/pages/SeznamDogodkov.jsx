import { useSearchParams } from 'react-router'
import NaslovStrani from '../components/NaslovStrani.jsx'
import FilterDogodkov from '../components/FilterDogodkov.jsx'
import KarticaDogodka from '../components/KarticaDogodka.jsx'
import Obvestilo from '../components/Obvestilo.jsx'
import Gumb from '../components/Gumb.jsx'
import { dogodki, kraji, zvrsti } from '../data/dogodki.js'
import { razvrstiPoDatumu } from '../utils/oblikovanje.js'

const razvrsceniDogodki = razvrstiPoDatumu(dogodki)

// Stran s seznamom vseh dogodkov. Filtri so shranjeni v naslovu (?zvrst=Jazz),
// zato jih je mogoče deliti s povezavo. Po povezavi z bazo bo filtriranje
// potekalo na strežniku.
function SeznamDogodkov() {
  const [parametri, setParametri] = useSearchParams()
  const iskanje = parametri.get('iskanje') ?? ''
  const zvrst = parametri.get('zvrst') ?? ''
  const kraj = parametri.get('kraj') ?? ''

  function spremeniFilter(kljuc, vrednost) {
    const novi = new URLSearchParams(parametri)
    if (vrednost) {
      novi.set(kljuc, vrednost)
    } else {
      novi.delete(kljuc)
    }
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
    const ujemaZvrst = !zvrst || dogodek.zvrst === zvrst
    const ujemaKraj = !kraj || dogodek.kraj === kraj
    return ujemaIskanje && ujemaZvrst && ujemaKraj
  })

  return (
    <>
      <title>Dogodki – Ritem</title>
      <NaslovStrani
        naslov="Vsi dogodki"
        podnaslov="Festivali in koncerti po Sloveniji, razvrščeni po datumu. Poišči dogodek po nazivu, izvajalcu, zvrsti ali kraju."
      >
        <Gumb to="/dodaj-dogodek">+ Dodaj dogodek</Gumb>
      </NaslovStrani>

      <div className="vsebnik">
        <FilterDogodkov
          iskanje={iskanje}
          zvrst={zvrst}
          kraj={kraj}
          zvrsti={zvrsti}
          kraji={kraji}
          onSprememba={spremeniFilter}
          onPonastavi={ponastaviFiltre}
        />

        <p className="stevilo-zadetkov" role="status">
          Najdenih dogodkov: <strong>{filtrirani.length}</strong>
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
            <p>Nobeden od dogodkov ne ustreza izbranim filtrom. Poskusi z drugim iskalnim nizom ali počisti filtre.</p>
          </Obvestilo>
        )}
      </div>
    </>
  )
}

export default SeznamDogodkov
