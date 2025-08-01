import React from 'react'
import { createPortal } from 'react-dom'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  message: string
  confirmText?: string
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title = 'Mensaje',
  message,
  confirmText = 'Cerrar',
}) => {
  if (!isOpen) return null

  return createPortal(
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-11/12 max-w-md p-6 text-center relative">
        <h2 className="text-xl font-bold text-[#001f3f] mb-4">{title}</h2>
        <p className="text-gray-700 mb-6">{message}</p>
        <button
          onClick={onClose}
          className="bg-[#001f3f] text-white px-6 py-2 rounded-full font-semibold hover:bg-rose-600 transition"
        >
          {confirmText}
        </button>
      </div>
    </div>,
    document.body
  )
}

export default Modal
