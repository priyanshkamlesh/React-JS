import React, { useEffect, useState } from 'react';
import Navbar from '../Components/Navbar';
import axios from '../Utils/axios';
import Card from '../Components/Card';

const Movies = () => {
    // --- STATE ---
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null); // New state for error handling

    // --- LOGIC ---
    const loadNextPage = () => {
        // Only increment if not currently loading
        if (!loading) {
            setPage(prevPage => prevPage + 1);
        }
    };

    const fetchTrendingMovies = async () => {
        setLoading(true);
        setError(null);
        try {
            // Using 'popular' endpoint as per your code
            const res = await axios.get(`/movie/popular?language=en-US&page=${page}`);

            // Append new movies to existing list
            setTrendingMovies(prevMovies => [...prevMovies, ...res.data.results]);

        } catch (err) {
            console.error("Error fetching movies:", err);
            setError("Failed to load movies. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    // --- EFFECT ---
    useEffect(() => {
        fetchTrendingMovies();
    }, [page]);

    // --- RENDER ---
    
    // Fallback UI for errors
    if (error && trendingMovies.length === 0) {
        return (
            <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center pt-24">
                <Navbar />
                <h1 className="text-3xl font-bold text-red-500 mt-24">Oops! Something went wrong.</h1>
                <p className="text-lg mt-4">{error}</p>
            </div>
        );
    }

    return (
        // Dark theme wrapper for the entire page
        <div className="min-h-screen bg-gray-900 text-gray-100 antialiased">
            <Navbar />
            
            <header className="py-12 px-6 md:px-16">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-wide border-b-4 border-sky-500 inline-block pb-1">
                    Popular Movies
                </h1>
                <p className="text-gray-400 mt-2 text-lg">
                    Discover millions of the latest and greatest films.
                </p>
            </header>

            {/* Movie Grid: Responsive and well-spaced */}
            {trendingMovies.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 px-6 md:px-16 pb-12">
                    {trendingMovies.map((movie, index) => (
                        // Card component is assumed to be styled for the dark theme
                        // Use index as part of key only if ID isn't unique enough when appending
                        <Card key={movie.id} data={movie} /> 
                    ))}
                </div>
            ) : (
                // Initial No Data/Loading State (will be covered by the grid during the first load)
                !loading && (
                    <h1 className="text-center mt-32 font-semibold text-2xl text-gray-400">
                        No movies found.
                    </h1>
                )
            )}

            {/* Loading Spinner for Infinite Scroll Effect (when appending) */}
            {loading && (
                <div className="flex justify-center py-10">
                    <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            )}


            {/* Load More Button: Stylish and centered */}
            {trendingMovies.length > 0 && !loading && (
                <div className="flex justify-center pb-20 pt-10 px-6">
                    <button
                        onClick={loadNextPage}
                        // Attractive Button Styling: Sky blue primary color, shadow, rounded
                        className="w-full max-w-lg bg-sky-500 text-white py-3 
                                   rounded-xl cursor-pointer hover:bg-sky-600 transition-colors 
                                   duration-200 font-bold uppercase tracking-wider shadow-lg 
                                   shadow-sky-500/30"
                    >
                        Load More Movies
                    </button>
                </div>
            )}
        </div>
    );
}

export default Movies;