import { Routes, Route } from 'react-router'
import Layout from './layouts/Layout.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<h1>Ritem</h1>} />
      </Route>
    </Routes>
  )
}

export default App
