import './Polje.css'

// Potrditveno polje (checkbox) z oznako in prostorom za napako.
function PotrditvenoPolje({ id, children, napaka, ...ostalo }) {
  const idNapake = `${id}-napaka`

  return (
    <div className={`polje polje--potrditveno ${napaka ? 'polje--napaka' : ''}`}>
      <div className="polje__vrstica">
        <input
          type="checkbox"
          id={id}
          name={id}
          className="polje__kljukica"
          aria-invalid={napaka ? true : undefined}
          aria-describedby={napaka ? idNapake : undefined}
          {...ostalo}
        />
        <label htmlFor={id} className="polje__oznaka-kljukice">
          {children}
        </label>
      </div>
      <p id={idNapake} className="polje__napaka">
        {napaka}
      </p>
    </div>
  )
}

export default PotrditvenoPolje
