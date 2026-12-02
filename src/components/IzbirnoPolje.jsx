import './Polje.css'

// Ponovno uporabno izbirno polje (<select>) z oznako.
// Možnosti prejme v propu "moznosti" – kot nize ali kot objekte
// { vrednost, oznaka }, če se prikazano besedilo razlikuje od vrednosti.
function IzbirnoPolje({ id, oznaka, moznosti, prazna, napaka, namig, obvezno = false, ...ostalo }) {
  const idNamiga = `${id}-namig`
  const idNapake = `${id}-napaka`
  const opis = [namig && idNamiga, napaka && idNapake].filter(Boolean).join(' ')

  return (
    <div className={`polje ${napaka ? 'polje--napaka' : ''}`}>
      <label htmlFor={id} className="polje__oznaka">
        {oznaka}
        {obvezno && (
          <span className="polje__obvezno" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      <select
        id={id}
        name={id}
        className="polje__vnos polje__izbira"
        aria-invalid={napaka ? true : undefined}
        aria-describedby={opis || undefined}
        aria-required={obvezno || undefined}
        {...ostalo}
      >
        {prazna && <option value="">{prazna}</option>}
        {moznosti.map((moznost) => {
          const vrednost = typeof moznost === 'string' ? moznost : moznost.vrednost
          const besedilo = typeof moznost === 'string' ? moznost : moznost.oznaka
          return (
            <option key={vrednost} value={vrednost}>
              {besedilo}
            </option>
          )
        })}
      </select>
      {namig && (
        <p id={idNamiga} className="polje__namig">
          {namig}
        </p>
      )}
      <p id={idNapake} className="polje__napaka">
        {napaka}
      </p>
    </div>
  )
}

export default IzbirnoPolje
