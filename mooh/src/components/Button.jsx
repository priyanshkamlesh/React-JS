import React from 'react'

const Button = ({variant , Save}) => {
  return (
    <div 
    onClick={Save}
    className='bg-gray-600/30 px-5 py-2 rounded-xl cursor-pointer text-xl font-bold '>{variant}</div>
  )
}

export default Button;