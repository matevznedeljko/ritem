import Logotip from './Logotip.jsx'
import Navigacija from './Navigacija.jsx'
import './Glava.css'

function Glava() {
  return (
    <header className="glava">
      <div className="vsebnik glava__vsebnik">
        <Logotip />
        <Navigacija />
      </div>
    </header>
  )
}

export default Glava
