import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div className='p-4 bg-indigo-500/40 rounded-2xl w-full flex items-center justify-around gap-5 mr-3'>
            <Link to ="/">Home</Link>
            <Link to="/Newpost">
                <button className=' cursor-pointer px-3 py-2 rounded-2xl text-white text-shadow-2xl bg-indigo-500 border-2 border-blue-800'>ADD NEW POST</button>
            </Link>
        </div>
    )
}

export default Navbar 