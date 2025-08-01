import type { ChangeEvent, FormEvent } from 'react'
import { useState } from 'react'
import { FaWhatsapp, FaFacebookF } from 'react-icons/fa'
import Modal from '../component/Modal' // Asegúrate que la ruta sea correcta

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    servicio: '',
    mensaje: '',
  })

  const [modalOpen, setModalOpen] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setModalOpen(true)
    setFormData({ nombre: '', email: '', servicio: '', mensaje: '' })
  }

  return (
    <div className="bg-white min-h-screen text-[#001f3f] flex flex-col">
      <main className="max-w-5xl mx-auto px-6 py-12 flex-grow">
        <h1 className="text-3xl font-extrabold mb-6 text-center">Contáctanos</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="nombre" className="block mb-2 font-semibold">Nombre</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#001f3f]"
                placeholder="Tu nombre"
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 font-semibold">Correo electrónico</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#001f3f]"
                placeholder="tu@email.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="servicio" className="block mb-2 font-semibold">Servicio</label>
            <select
              id="servicio"
              name="servicio"
              value={formData.servicio}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#001f3f]"
            >
              <option value="" disabled>Selecciona un servicio</option>
              <option value="consultoria">Consultoría</option>
              <option value="contabilidad">Contabilidad</option>
              <option value="asesorias">Asesorías</option>
              <option value="otro">Otro</option>
            </select>
          </div>

          <div>
            <label htmlFor="mensaje" className="block mb-2 font-semibold">Problema</label>
            <textarea
              id="mensaje"
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              required
              rows={5}
              className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#001f3f]"
              placeholder="Describe tu problema o consulta"
            />
          </div>

          <button
            type="submit"
            className="bg-[#001f3f] text-white font-semibold px-6 py-3 rounded-md hover:bg-rose-600 transition w-full md:w-auto"
          >
            Enviar
          </button>
        </form>

        {/* Redes sociales */}
        <div className="mt-12 flex justify-center gap-8 text-[#001f3f] text-3xl">
          <a
            href="https://wa.me/525512345678"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hover:text-green-500 transition"
          >
            <FaWhatsapp />
          </a>
          <a
            href="https://facebook.com/tuPagina"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="hover:text-blue-600 transition"
          >
            <FaFacebookF />
          </a>
        </div>
      </main>

      {/* Modal de confirmación */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="¡Gracias por tu mensaje!"
        message="Nos pondremos en contacto contigo muy pronto."
      />
    </div>
  )
}

export default Contacto
