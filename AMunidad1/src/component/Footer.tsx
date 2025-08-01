const Footer = () => {
  return (
    <footer className="bg-[#001f3f] text-white py-8 px-6 text-center mt-20">
      <p className="mb-4 font-semibold text-sm md:text-base">
        Proyecto universitario. No es una consultora real.
      </p>
      <div className="mb-4 space-y-2 md:space-y-0 md:flex md:justify-center md:gap-8 text-sm md:text-base">
        <div>
          <strong>Teléfono:</strong> <a href="tel:+525512345678" className="underline hover:text-rose-400">+52 55 1234 5678</a>
        </div>
        <div>
          <strong>Email:</strong> <a href="mailto:contacto@balturs.edu.mx" className="underline hover:text-rose-400">contacto@balturs.edu.mx</a>
        </div>
        <div>
          <strong>Dirección:</strong> Av. Universidad 123, Ciudad, México
        </div>
      </div>
      <p className="text-xs opacity-70">
        © {new Date().getFullYear()} Balch Tours. Todos los derechos reservados.
      </p>
    </footer>
  )
}

export default Footer
