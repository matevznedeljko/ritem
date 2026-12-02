import './OkvirObrazca.css'

// Oblikovan okvir za krajše obrazce (prijava, registracija).
// Obrazec in ostalo vsebino prejme prek children, besedilo pod obrazcem prek "noga".
function OkvirObrazca({ naslov, opis, children, noga }) {
  return (
    <section className="okvir-obrazca" aria-labelledby="okvir-obrazca-naslov">
      <h1 id="okvir-obrazca-naslov" className="okvir-obrazca__naslov">
        {naslov}
      </h1>
      {opis && <p className="okvir-obrazca__opis">{opis}</p>}
      {children}
      {noga && <div className="okvir-obrazca__noga">{noga}</div>}
    </section>
  )
}

export default OkvirObrazca
