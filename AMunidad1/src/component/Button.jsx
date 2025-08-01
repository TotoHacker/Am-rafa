const Button = ({ text, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-primary text-white px-6 py-2 rounded-xl font-semibold hover:bg-blue-900 transition"
    >
      {text}
    </button>
  )
}

export default Button
