import React from 'react'

const Button = ({onClick }) => {

  return (
   <button
          onClick={onClick}
          className="px-10 py-3 text-2xl font-semibold rounded-full shadow-2xl bg-gradient-to-r from-amber-400 to-orange-600 text-white hover:scale-110 cursor-pointer hover:shadow-amber-500 transition-all duration-700">
          ENTER</button>
  )
}

export default Button;