import './Polje.css'

// Ponovno uporabno vnosno polje z oznako (label), namigom in
// rezerviranim prostorom za sporočilo o napaki.
// Z "vecvrsticno" se izriše kot <textarea>.
function VnosnoPolje({
  id,
  oznaka,
  type = 'text',
  napaka,
  namig,
  obvezno = false,
  vecvrsticno = false,
  ...ostalo
}) {
  const idNamiga = `${id}-namig`
  const idNapake = `${id}-napaka`
  const opis = [namig && idNamiga, napaka && idNapake].filter(Boolean).join(' ')

  const lastnosti = {
    id,
    name: id,
    className: 'polje__vnos',
    'aria-invalid': napaka ? true : undefined,
    'aria-describedby': opis || undefined,
    'aria-required': obvezno || undefined,
    ...ostalo,
  }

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
      {vecvrsticno ? <textarea rows={5} {...lastnosti} /> : <input type={type} {...lastnosti} />}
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

export default VnosnoPolje
