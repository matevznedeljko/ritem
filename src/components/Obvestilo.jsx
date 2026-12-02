import './Obvestilo.css'

// Okvir za sporočila uporabniku (napaka, uspeh, informacija).
// Vsebino sporočila prejme prek children.
function Obvestilo({ vrsta = 'info', naslov, children }) {
  return (
    <div className={`obvestilo obvestilo--${vrsta}`} role={vrsta === 'napaka' ? 'alert' : 'status'}>
      {naslov && <p className="obvestilo__naslov">{naslov}</p>}
      <div className="obvestilo__vsebina">{children}</div>
    </div>
  )
}

export default Obvestilo
