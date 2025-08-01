import { FaCalculator, FaFileInvoiceDollar, FaBalanceScale, FaUsers } from 'react-icons/fa'
import ServicesCatalog from '../component/ServicesCatalog'


// Servicios originales
const services = [
  {
    title: 'Contabilidad General',
    description: 'Registros, conciliaciones y estados financieros.',
    icon: FaCalculator,
    price: '$2,500 MXN',
  },
  {
    title: 'Declaraciones Fiscales',
    description: 'Cálculo y presentación de impuestos ante el SAT.',
    icon: FaFileInvoiceDollar,
    price: '$1,800 MXN',
  },
  {
    title: 'Asesoría Fiscal',
    description: 'Estrategias para optimizar tu carga tributaria.',
    icon: FaBalanceScale,
    price: '$2,000 MXN',
  },
  {
    title: 'Nómina y Personal',
    description: 'Cálculo de sueldos, IMSS y obligaciones laborales.',
    icon: FaUsers,
    price: '$3,000 MXN',
  },
]

// Crear array con price = "Free" e isFree = true para cambiar color
const freeServices = services.map(service => ({
  ...service,
  price: 'Free',
  isFree: true,
}))

const FreeAdvisories = () => {
  return (
    <>
      <ServicesCatalog services={freeServices} />
    </>
  )
}

export default FreeAdvisories
