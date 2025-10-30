import React from 'react'

const Footer = () => {
  return (
     <div className="grid grid-cols-3 gap-4 bg-[#03233F] py-10 px-10 text-white">
      <img  src="/logo.png"  className='h-70 w-80 object-contain'/>
      <div className="flex flex-col gap-2">
        <h1 className="text-lg font-bold">Contact Us</h1>
        <p className="text-blue-200  text-shadow-black"><b>Email :</b> example@gmail.com</p>
        <p className="text-blue-200  text-shadow-black"><b>Phone :</b> +91 12345 67890</p>
        <p className="text-blue-200  text-shadow-black"><b>Address :</b> Lorem ipsum dolor sit amet.</p>
        <p className="text-blue-200  text-shadow-black">Whatsapp</p>

      </div>
      <div className="flex flex-col gap-2">
        <h1 className="text-lg font-bold">Follow Us</h1>
        <p className="text-blue-200  text-shadow-black">Face-Book</p>
        <p className="text-blue-200  text-shadow-black">X</p>
        <p className="text-blue-200  text-shadow-black">Instagram</p>
      </div>
    </div>
  )
}

export default Footer