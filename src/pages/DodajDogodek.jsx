import NaslovStrani from '../components/NaslovStrani.jsx'
import ObrazecDogodka from '../components/ObrazecDogodka.jsx'

function DodajDogodek() {
  return (
    <>
      <title>Dodaj dogodek – Ritem</title>
      <NaslovStrani
        naslov="Dodaj nov dogodek"
        podnaslov="Izpolni podatke o festivalu ali koncertu. Polja, označena z *, so obvezna."
      />
      <div className="vsebnik">
        <ObrazecDogodka povezavaPreklici="/dogodki" />
      </div>
    </>
  )
}

export default DodajDogodek
