import React from 'react';

import { Link } from 'react-router-dom'; 

const Navbar = () => {

    const navItems = [
        { name: "Movies", path: "/movies" },
        { name: "TV Shows", path: "/tv" }, 

    ];

    return (
       
        <nav className="sticky top-0 z-40 bg-[#032541] shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    
                    
                    <div className="flex items-center space-x-6">
                        
                      
                        <div className="flex-shrink-0">
                            <Link to='/' className="flex items-center space-x-2">

                                <span className="text-white text-3xl font-bold tracking-wider cursor-pointer">
                                    TMDB
                                </span>
                            </Link>
                        </div>

                        
                        <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
                            {navItems.map((item) => (
                                <Link
                                    to={item.path}
                                    className="text-white text-sm font-semibold transition duration-150 ease-in-out
                                               hover:text-gray-300 py-1"
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center space-x-4">
                        
                       
                        <div className="text-white border border-white/50 px-2 py-0.5 rounded-md text-sm cursor-pointer hover:bg-white/10 transition">
                            EN
                        </div>
                        
      
                        <div className="bg-sky-500 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm cursor-pointer hover:bg-sky-600 transition">
                            P
                        </div>

                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;