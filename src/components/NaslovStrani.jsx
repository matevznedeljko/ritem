import './NaslovStrani.css'

// Glava posamezne strani z naslovom, podnaslovom in poljubno dodatno
// vsebino (npr. gumbi), ki jo prejme prek children.
function NaslovStrani({ naslov, podnaslov, children }) {
  return (
    <div className="naslov-strani">
      <div className="vsebnik naslov-strani__vsebnik">
        <div>
          <h1 className="naslov-strani__naslov">{naslov}</h1>
          {podnaslov && <p className="naslov-strani__podnaslov">{podnaslov}</p>}
        </div>
        {children && <div className="naslov-strani__dodatno">{children}</div>}
      </div>
    </div>
  )
}

export default NaslovStrani
