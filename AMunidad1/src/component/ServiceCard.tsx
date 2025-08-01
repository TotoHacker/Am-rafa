import React from 'react'
import type { IconType } from 'react-icons'

interface ServiceCardProps {
  title: string
  description: string
  Icon: IconType
  price?: string
  isFree?: boolean
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, Icon, price, isFree }) => {
  return (
    <div className="bg-[#4A637D] shadow-md rounded-2xl p-8 border border-transparent hover:shadow-lg transition flex flex-col items-center text-center cursor-pointer relative">
      {price && (
        <div
          className={`absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold shadow-lg ${
            isFree ? 'bg-green-500' : 'bg-rose-500'
          } text-white`}
        >
          {price}
        </div>
      )}

      <div className="text-white text-6xl mb-6">
        <Icon />
      </div>

      <h3 className="text-2xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-white/90 mb-6">{description}</p>

      <button
        type="button"
        className={`mt-auto px-6 py-2 rounded-full font-semibold transition ${
          isFree
            ? 'bg-white text-green-600 hover:bg-green-500 hover:text-white'
            : 'bg-white text-[#4A637D] hover:bg-rose-500 hover:text-white'
        }`}
      >
        {isFree ? 'Agendar Gratis' : 'Solicitar'}
      </button>
    </div>
  )
}

export default ServiceCard
