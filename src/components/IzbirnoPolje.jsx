import './Polje.css'

// Ponovno uporabno izbirno polje (<select>) z oznako.
// Možnosti prejme kot seznam nizov v propu "moznosti".
function IzbirnoPolje({ id, oznaka, moznosti, prazna, napaka, obvezno = false, ...ostalo }) {
  const idNapake = `${id}-napaka`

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
        aria-describedby={napaka ? idNapake : undefined}
        aria-required={obvezno || undefined}
        {...ostalo}
      >
        {prazna && <option value="">{prazna}</option>}
        {moznosti.map((moznost) => (
          <option key={moznost} value={moznost}>
            {moznost}
          </option>
        ))}
      </select>
      <p id={idNapake} className="polje__napaka">
        {napaka}
      </p>
    </div>
  )
}

export default IzbirnoPolje
