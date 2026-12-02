import { useEffect } from 'react'
import { useLocation } from 'react-router'

// Ob menjavi strani se pomaknemo na vrh, da uporabnik ne ostane sredi strani.
function PomikNaVrh() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default PomikNaVrh
