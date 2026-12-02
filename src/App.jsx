import { Routes, Route } from 'react-router'
import Layout from './layouts/Layout.jsx'
import DomacaStran from './pages/DomacaStran.jsx'
import NiNajdeno from './pages/NiNajdeno.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DomacaStran />} />
        <Route path="*" element={<NiNajdeno />} />
      </Route>
    </Routes>
  )
}

export default App
