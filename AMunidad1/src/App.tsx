import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './views/home'
import Nosotros from './views/nosotros'
import Contacto from './views/contactanos'
import Services from './views/servicios'
import FreeAdvisories from './views/recursosFree'
import Header from './component/Header'
import Footer from './component/Footer'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Services />} />
        <Route path="/recursos" element={<FreeAdvisories />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
