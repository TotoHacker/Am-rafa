import ServicesCatalog from '../component/ServicesCatalog'

import { 
  FaCalculator, 
  FaFileInvoiceDollar, 
  FaBalanceScale, 
  FaUsers, 
  FaChartLine, 
  FaBriefcase, 
  FaHandshake, 
  FaMoneyCheckAlt, 
  FaFileContract, 
  FaClipboardList, 
  FaRegChartBar, 
  FaRegLightbulb
} from 'react-icons/fa'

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
  {
    title: 'Consultoría Financiera',
    description: 'Análisis y estrategias para crecimiento empresarial.',
    icon: FaChartLine,
    price: '$3,500 MXN',
  },
  {
    title: 'Gestión de Proyectos',
    description: 'Planificación y control de proyectos empresariales.',
    icon: FaBriefcase,
    price: '$2,800 MXN',
  },
  {
    title: 'Mediación y Resolución de Conflictos',
    description: 'Soluciones para conflictos laborales y comerciales.',
    icon: FaHandshake,
    price: '$2,200 MXN',
  },
  {
    title: 'Auditoría Interna',
    description: 'Revisión y mejora de procesos contables y administrativos.',
    icon: FaMoneyCheckAlt,
    price: '$4,000 MXN',
  },
  {
    title: 'Contratos y Asesoría Legal',
    description: 'Elaboración y revisión de contratos y documentos legales.',
    icon: FaFileContract,
    price: '$1,900 MXN',
  },
  {
    title: 'Control y Cumplimiento Normativo',
    description: 'Aseguramos que tu empresa cumpla con las normativas vigentes.',
    icon: FaClipboardList,
    price: '$2,400 MXN',
  },
  {
    title: 'Análisis de Indicadores Financieros',
    description: 'Reportes y análisis para la toma de decisiones estratégicas.',
    icon: FaRegChartBar,
    price: '$3,200 MXN',
  },
  {
    title: 'Capacitación Contable y Fiscal',
    description: 'Cursos y talleres para actualizar a tu equipo.',
    icon: FaRegLightbulb,
    price: '$1,700 MXN',
  },
]


const Services = () => {
  return (
    <>
      <ServicesCatalog services={services} />
    </>
  )
}

export default Services
