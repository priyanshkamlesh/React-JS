import Baner from "../Components/Baner";
import Navbar from "../Components/Navbar";
// We will assume the Search component is now integrated within Baner for better UI
import Trending from "../Components/Trending";
import Footer from "../Components/Footer";
import axios from "../Utils/axios";
import { useEffect, useState } from "react";

const Home = () => {
  const [popularMovies, setPopularMovies] = useState([]);
  const [popularTvShows, setPopularTvShows] = useState([]);
  const [loading, setLoading] = useState(false); 


  const fetchAllData = async () => {
    setLoading(true);
    try {
      const movieRes = await axios.get("/trending/movie/day?language=en-US");
      setPopularMovies(movieRes.data.results);
      
      const tvRes = await axios.get("/trending/tv/day?language=en-US");
      setPopularTvShows(tvRes.data.results); 
      
    } catch (error) {
      console.error("Error fetching trending data:", error);
     
    } finally {
    setLoading(false); 
    }
  };

  
  useEffect(() => {
    fetchAllData();
  }, []);

  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex justify-center items-center">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mb-4 "></div>
          <p className="text-xl text-sky-500 font-semibold">Loading data...</p>
        </div>
      </div>
    );
  }
  return (
  
    <div className="min-h-screen bg-gray-900 text-gray-100 antialiased">
     
      <Navbar />
      <Baner /> 
      
      <main>
        
        <div className="px-6 md:px-12 lg:px-16 py-8">
          <Trending title={"Trending Movies"} data={popularMovies} />
        </div>

        <div className="px-6 md:px-12 lg:px-16 py-8">
          <Trending title={"Trending Tv Shows"} data={popularTvShows} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;