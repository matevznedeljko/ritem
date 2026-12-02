import './Znacka.css'

// Majhna oznaka, npr. za glasbeno zvrst ali vrsto dogodka.
function Znacka({ besedilo, poudarjena = false }) {
  return <span className={`znacka ${poudarjena ? 'znacka--poudarjena' : ''}`}>{besedilo}</span>
}

export default Znacka
