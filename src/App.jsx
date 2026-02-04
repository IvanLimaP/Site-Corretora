import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'

import Header from './components/Header/Header'
import Menu from './components/Menu/Menu'
import Footer from './components/Footer/Footer'

import Home from './pages/Home/Home'
import Casas from './pages/Casas/Casas'
import Terrenos from './pages/Terrenos/Terrenos'
import Galpoes from './pages/Galpoes/Galpoes'
import Lojas from './pages/Lojas/Lojas'

export default function App() {
  return (
    <ThemeProvider>
      <Header />
      <Menu />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/casas" element={<Casas />} />
        <Route path="/terrenos" element={<Terrenos />} />
        <Route path="/galpoes" element={<Galpoes />} />
        <Route path="/lojas" element={<Lojas />} />
      </Routes>

      <Footer />
    </ThemeProvider>
  )
}
