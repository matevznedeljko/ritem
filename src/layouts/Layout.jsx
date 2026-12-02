import { Outlet } from 'react-router'
import Glava from '../components/Glava.jsx'
import Noga from '../components/Noga.jsx'
import PomikNaVrh from '../components/PomikNaVrh.jsx'
import './Layout.css'

// Skupna postavitev vseh strani: glava, vsebina strani (Outlet) in noga.
function Layout() {
  return (
    <>
      <a href="#glavna-vsebina" className="preskoci">
        Preskoči na vsebino
      </a>
      <PomikNaVrh />
      <Glava />
      <main id="glavna-vsebina" className="glavna" tabIndex={-1}>
        <Outlet />
      </main>
      <Noga />
    </>
  )
}

export default Layout
