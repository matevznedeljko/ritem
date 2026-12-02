import VnosnoPolje from './VnosnoPolje.jsx'
import IzbirnoPolje from './IzbirnoPolje.jsx'
import Gumb from './Gumb.jsx'
import './FilterDogodkov.css'

// Vmesnik za iskanje in filtriranje dogodkov.
// Najprej se izbere regija, nato kraj v tej regiji.
// Vrednosti, možnosti in funkcije za spremembe prejme prek props.
function FilterDogodkov({
  iskanje,
  regija,
  kraj,
  zvrst,
  moznostiRegij,
  moznostiKrajev,
  zvrsti,
  onSprememba,
  onPonastavi,
}) {
  const filtriAktivni = Boolean(iskanje || regija || kraj || zvrst)

  return (
    <form className="filter" role="search" aria-label="Iskanje dogodkov" onSubmit={(e) => e.preventDefault()}>
      <div className="filter__iskanje">
        <VnosnoPolje
          id="iskanje"
          oznaka="Išči po nazivu ali izvajalcu"
          type="search"
          placeholder="npr. Siddharta, Kreslin, jazz …"
          value={iskanje}
          onChange={(e) => onSprememba('iskanje', e.target.value)}
        />
      </div>
      <IzbirnoPolje
        id="regija"
        oznaka="1. Regija"
        prazna="Vse regije"
        moznosti={moznostiRegij}
        value={regija}
        onChange={(e) => onSprememba('regija', e.target.value)}
      />
      <IzbirnoPolje
        id="kraj"
        oznaka="2. Kraj"
        prazna={regija ? 'Vsi kraji v regiji' : 'Najprej izberi regijo'}
        moznosti={moznostiKrajev}
        value={kraj}
        disabled={!regija}
        onChange={(e) => onSprememba('kraj', e.target.value)}
      />
      <IzbirnoPolje
        id="zvrst"
        oznaka="Zvrst"
        prazna="Vse zvrsti"
        moznosti={zvrsti}
        value={zvrst}
        onChange={(e) => onSprememba('zvrst', e.target.value)}
      />
      <div className="filter__ponastavi">
        <Gumb vrsta="sekundarni" onClick={onPonastavi} disabled={!filtriAktivni} polnaSirina>
          Počisti filtre
        </Gumb>
      </div>
    </form>
  )
}

export default FilterDogodkov
