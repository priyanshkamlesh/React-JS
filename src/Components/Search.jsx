import React, { useState } from 'react';


const Search = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            console.log('Banner Search for:', searchTerm);
            // Implement actual search logic, e.g., router.push(`/search?q=${searchTerm}`);
        } else {
            console.log('Banner search field is empty.');
        }
    };

    return (
        <div className="w-full max-w-lg mx-auto"> {/* Adjust max-w as needed for desired width */}
            <form
                onSubmit={handleSearch}
                className="flex items-center rounded-full overflow-hidden
                           bg-white border-2 border-sky-500 shadow-2xl" /* Key changes here */
            >
                <input
                    type="text"
                    placeholder="Search" /* Simpler placeholder for this context */
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 py-3 px-6 text-lg text-gray-800 placeholder-gray-500
                               bg-white border-none outline-none focus:ring-0"
                    aria-label="Search on banner"
                />
                <button
                    type="submit"
                    className="bg-sky-500 hover:bg-sky-600 text-white font-semibold
                               py-3 px-6 text-lg transition duration-200 ease-in-out
                               whitespace-nowrap"
                >
                    Search
                </button>
            </form>
        </div>
    );
};

export default Search;