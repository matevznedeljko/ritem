import { Routes, Route } from 'react-router'
import Layout from './layouts/Layout.jsx'
import DomacaStran from './pages/DomacaStran.jsx'
import NiNajdeno from './pages/NiNajdeno.jsx'
import SeznamDogodkov from './pages/SeznamDogodkov.jsx'
import PodrobnostiDogodka from './pages/PodrobnostiDogodka.jsx'
import DodajDogodek from './pages/DodajDogodek.jsx'
import UrediDogodek from './pages/UrediDogodek.jsx'
import Prijava from './pages/Prijava.jsx'
import Registracija from './pages/Registracija.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DomacaStran />} />
        <Route path="dogodki" element={<SeznamDogodkov />} />
        <Route path="dogodki/:id" element={<PodrobnostiDogodka />} />
        <Route path="dogodki/:id/uredi" element={<UrediDogodek />} />
        <Route path="dodaj-dogodek" element={<DodajDogodek />} />
        <Route path="prijava" element={<Prijava />} />
        <Route path="registracija" element={<Registracija />} />
        <Route path="*" element={<NiNajdeno />} />
      </Route>
    </Routes>
  )
}

export default App
