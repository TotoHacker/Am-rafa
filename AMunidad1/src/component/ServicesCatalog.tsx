import React from 'react'
import type { IconType } from 'react-icons'
import ServiceCard from './ServiceCard'

interface Service {
  title: string
  description: string
  icon: IconType
  price: string
  isFree?: boolean
}

interface ServicesCatalogProps {
  services: Service[]
}

const ServicesCatalog: React.FC<ServicesCatalogProps> = ({ services }) => {
  return (
    <section className="py-16 px-8 bg-gray-50">
      <h2 className="text-3xl font-bold text-center text-[#001f3f] mb-10">Nuestros Servicios</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {services.map(({ title, description, icon: Icon, price, isFree }, i) => (
          <ServiceCard
            key={i}
            title={title}
            description={description}
            Icon={Icon}
            price={price}
            isFree={isFree}
          />
        ))}
      </div>
    </section>
  )
}

export default ServicesCatalog
