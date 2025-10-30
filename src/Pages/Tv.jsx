import React, { useEffect, useState } from 'react';
import Navbar from '../Components/Navbar';
import axios from '../Utils/axios';
import Card from '../Components/Card';

const TvShows = () => {
    const [trendingTvShows, setTrendingTvShows] = useState([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null); 

    const loadNextPage = () => {
        if (!loading) {
            setPage(prevPage => prevPage + 1);
        }
    };

    const fetchTrendingTvShows = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await axios.get(`/tv/popular?language=en-US&page=${page}`);

        
            setTrendingTvShows(prevShows => [...prevShows, ...res.data.results]);

        } catch (err) {
            console.error("Error fetching TV shows:", err);
            setError("Failed to load TV shows. Please check your connection.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTrendingTvShows();
    }, [page]);

    
    if (error && trendingTvShows.length === 0) {
        return (
            <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center pt-24">
                <Navbar />
                <h1 className="text-3xl font-bold text-red-500 mt-24">Oops! Something went wrong.</h1>
                <p className="text-lg mt-4">{error}</p>
            </div>
        );
    }

    return (
    
        <div className="min-h-screen bg-gray-900 text-gray-100 antialiased">
            <Navbar />
         
            <header className="py-12 px-6 md:px-16">
                <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-wide border-b-4 border-sky-500 inline-block pb-1">
                    Popular TV Shows
                </h1>
                <p className="text-gray-400 mt-2 text-lg">
                    Find your next binge-worthy series.
                </p>
            </header>

       
            {trendingTvShows.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 px-6 md:px-16 pb-12">
                    {trendingTvShows.map((show) => (
                       
                        <Card key={show.id} data={show} /> 
                    ))}
                </div>
            ) : (
                !loading && (
                    <h1 className="text-center mt-32 font-semibold text-2xl text-gray-400">
                        No TV shows found.
                    </h1>
                )
            )}

        
            {loading && (
                <div className="flex justify-center py-10">
                    <div className="w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            )}


            {trendingTvShows.length > 0 && !loading && (
                <div className="flex justify-center pb-20 pt-10 px-6">
                    <button
                        onClick={loadNextPage}
                        className="w-full max-w-lg bg-sky-500 text-white py-3 
                                   rounded-xl cursor-pointer hover:bg-sky-600 transition-colors 
                                   duration-200 font-bold uppercase tracking-wider shadow-lg 
                                   shadow-sky-500/30"
                    >
                        Load More TV Shows
                    </button>
                </div>
            )}
        </div>
    );
}

export default TvShows;