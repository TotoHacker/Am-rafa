
import NosotrosImage from '../assets/nosotros.jpg' // Pon tu imagen aquí

const Nosotros = () => {
  return (
    <div className="bg-white min-h-screen text-[#001f3f] flex flex-col">

      <section className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-10">
        {/* Imagen - izquierda en desktop */}
        <div className="md:w-1/2">
          <img
            src={NosotrosImage}
            alt="Nosotros"
            className="w-full h-auto rounded-lg shadow-lg object-cover"
          />
        </div>

        {/* Texto biografía - derecha en desktop */}
        <div className="md:w-1/2 text-justify text-base md:text-lg leading-relaxed">
          <p className="mb-4">
            Desde muy pequeño sentí una conexión natural con los números. Mientras otros veían solo cuentas y columnas, yo encontraba lógica, orden y sentido. Ese interés se convirtió en vocación, y con los años, me llevó a formarme profesionalmente en el ámbito contable.
          </p>
          <p className="mb-4">
            Mi camino no fue casual: he vivido de cerca los desafíos que enfrentan pequeñas y medianas empresas al tratar de cumplir con sus obligaciones fiscales sin perder el rumbo. Por eso, decidí crear Balch Tours Consultora Contable, una firma enfocada en brindar servicios contables claros, confiables y accesibles para todos aquellos emprendedores, negocios y organizaciones que buscan más que solo un contador: buscan un aliado.
          </p>
          <p className="mb-4">
            Creemos que la contabilidad no es solo llenar formatos ni presentar declaraciones. Es entender tu negocio, acompañarte en tus decisiones financieras y ayudarte a crecer con seguridad, planeación y transparencia.
          </p>
          <p>
            Desde el corazón de Quintana Roo, trabajamos con pasión y profesionalismo, combinando experiencia técnica con un trato cercano y humano. Nos encargamos de los números, para que tú te enfoques en lo que mejor sabes hacer: hacer crecer tu empresa.
          </p>
        </div>
      </section>

      {/* Dos cards abajo */}
      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#4A637D] p-8 rounded-lg shadow-lg text-white text-center flex flex-col justify-center">
          <h3 className="text-2xl font-semibold mb-4">Misión</h3>
          <p>
            Brindar servicios contables integrales, confiables y accesibles, orientados a empresas, emprendedores y personas físicas que buscan cumplir con sus obligaciones fiscales de manera clara, ordenada y eficiente.  Nos comprometemos a ofrecer soluciones personalizadas, cercanas y éticas que impulsen el crecimiento financiero de nuestros clientes.
          </p>
        </div>
        <div className="bg-[#4A637D] p-8 rounded-lg shadow-lg text-white text-center flex flex-col justify-center">
          <h3 className="text-2xl font-semibold mb-4">Visión</h3>
          <p>
            Ser una consultora contable reconocida en Quintana Roo y todo México por nuestra atención humana, profesionalismo y compromiso con la claridad financiera. Aspiramos a transformar la manera en que las personas entienden y manejan su contabilidad, convirtiéndonos en aliados estratégicos del desarrollo empresarial.
          </p>
        </div>
      </section>

    </div>
  )
}

export default Nosotros
