import {  FaHandshake, FaMoneyBillWave, FaChalkboardTeacher } from 'react-icons/fa'
import LogoImage from '../assets/Proyecto Quitar fondo.png'

const Home = () => {
  return (
    <div className="bg-white min-h-screen text-[#001f3f]">

      {/* Hero Section */}
      <section className="relative bg-[#4b5563] text-white h-[300px] md:h-[350px] overflow-hidden flex items-center">
      {/* Franjas diagonales de fondo */}
      <div className="absolute top-42  left-0 w-[200px] h-full z-0">
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] rotate-[-45deg] flex flex-col gap-4">
      <div className="w-[200vw] h-20 bg-[#001f3f]"></div>
      <div className="w-[200vw] h-20 bg-[#001f3f]"></div>
      <div className="w-[200vw] h-20 bg-[#001f3f]"></div>
    </div>

      </div>

  {/* Texto pegado totalmente a la izquierda */}
    <div className="relative z-10 w-full flex flex-col items-end justify-start text-right pr-6">
      <h2 className="text-2xl md:text-4xl font-bold leading-tight mb-2">
        “Donde tus finanzas descansan
      </h2>
      <h3 className="text-xl md:text-3xl font-semibold leading-snug">
        … como tú en el Caribe.”
      </h3>
    </div>



</section>


      {/* Presentación */}
      <section className="py-8 px-6 text-center">
  <h1 className="text-3xl md:text-4xl font-extrabold mb-2">BalTurs</h1>
  <h2 className="text-lg md:text-2xl font-semibold mb-6">Consultora Contable</h2>

  <div className="max-w-5xl mx-auto bg-[#001f3f]/10 p-6 rounded-md flex flex-col md:flex-row items-start gap-6 text-left">
    {/* Imagen en lugar del ícono */}
    <div className="w-56 md:w-80 h-auto ">
  <img
    src={LogoImage}
    alt="Logo BalTurs"
    className="w-full object-contain"
  />
</div>


    {/* Texto a la derecha */}
    <div className="text-base md:text-lg leading-relaxed">
      <p>
        Balch Tours Consultora Contable nace en el corazón del Caribe, con la misión de ayudar a
        personas físicas, emprendedores y empresas a tener sus finanzas sanas, claras y ordenadas.
      </p>
      <br />
      <p>
        Combinamos experiencia contable con atención personalizada, asesoría estratégica, y herramientas modernas para optimizar tu gestión financiera con seguridad y tranquilidad.
      </p>
      <br />
      <p>
        En Balch Tours la eficacia es clave... nosotros nos encargamos de tus números.
      </p>
    </div>
  </div>
</section>


      {/* Servicios */}
      <section id="servicios" className="py-8 px-6 bg-white text-center">
  <h3 className="text-xl font-bold mb-6">Nuestros Servicios</h3>

  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
    {/* Consultoría */}
    <div className="bg-[#001f3f]/10 p-6 rounded-lg shadow-md min-h-[250px] flex flex-col justify-center">
      <div className="text-4xl mb-4 text-[#001f3f] flex justify-center">
        <FaHandshake />
      </div>
      <h4 className="font-semibold text-lg mb-2">Consultoría</h4>
    </div>

    {/* Contabilidad - tarjeta más grande */}
    <div className="bg-[#001f3f]/10 p-8 rounded-lg shadow-lg min-h-[320px] flex flex-col justify-center scale-105 md:scale-110 transition-transform duration-300">
      <div className="text-5xl mb-6 text-[#001f3f] flex justify-center">
        <FaMoneyBillWave />
      </div>
      <h4 className="font-semibold text-xl mb-2">Contabilidad</h4>
    </div>

    {/* Asesorías */}
    <div className="bg-[#001f3f]/10 p-6 rounded-lg shadow-md min-h-[250px] flex flex-col justify-center">
      <div className="text-4xl mb-4 text-[#001f3f] flex justify-center">
        <FaChalkboardTeacher />
      </div>
      <h4 className="font-semibold text-lg mb-2">Asesorías</h4>
    </div>
  </div>
</section>
    </div>
  )
}

export default Home
