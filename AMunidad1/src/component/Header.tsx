import { Link } from 'react-router-dom'
import logo from '../assets/Adobe Express - file.png'

const Header = () => {
  return (
    <header className="bg-[#001f3f] text-white py-4 px-6 flex justify-between items-center">
      <nav className="flex gap-6 font-semibold text-sm md:text-base">
        <Link to="/" className="hover:text-gray-300 transition">Inicio</Link>
        <Link to="/servicios" className="hover:text-gray-300 transition">Servicios</Link>
        <Link to="/recursos" className="hover:text-gray-300 transition">Recursos gratuitos</Link>
        <Link to="/nosotros" className="hover:text-gray-300 transition">¿Quiénes somos?</Link>
        <Link to="/contacto" className="hover:text-gray-300 transition">Contacto</Link>
      </nav>
      <div className="w-12 h-auto">
        <img src={logo} alt="Balch logo" className="w-full h-auto" />
      </div>
    </header>
  )
}

export default Header
