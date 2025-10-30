import React, { useEffect, useState } from 'react'
import Navbar from '../Components/Navbar'
import { useLocation } from 'react-router-dom'
import axios from '../Utils/axios'
import { cover_img_path, img_path } from '../Utils/image'

const Section = () => {

    const location = useLocation()
    const [movie, setMovie] = useState({})

    async function fetchPartMovie() {
        try {
            const res = await axios.get(`/movie/${location.state}?language=en-US`)

            console.log(res.data);
            setMovie(res.data)

        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        fetchPartMovie()
    }, [])


    return (
        <div>
            {/* {location.pathname} */}
            <Navbar />
            <div className='mt-10'>
                <div className="h-[70vh] w-screen flex flex-col lg:flex-row p-10 gap-10 relative z-20  bg-gradient-to-r from-[#0b1829] to-[#14243d] overflow-hidden ">
                    <div
                    className="absolute inset-0 bg-cover bg-top opacity-30  "
                    style={{
                        backgroundImage: movie.backdrop_path
                            ? `url(${cover_img_path + movie.backdrop_path})`
                            : "none"
                    }}
                ></div>

                    <div className="flex flex-col items-center">
                        <img
                            className="rounded-lg shadow-lg w-72"
                            src={img_path + movie.poster_path}
                            alt="Poster"
                        />
                        <div className="bg-[#e50914] w-full text-center mt-4 rounded-lg py-2 cursor-pointer font-semibold text-sm">
                            Now Streaming • Watch Now
                        </div>
                    </div>


                    <div className="flex flex-col text-white gap-4 w-full">
                        <h1 className="text-4xl font-bold">
                            {movie.original_title}{" "}
                            <span className="text-gray-400 text-3xl">({movie.release_date})</span>
                        </h1>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                            <span className="bg-[#1f2a44] px-2 py-1 rounded-md text-xs font-bold">
                                U/A 16+
                            </span>
                            <span>{movie.release_date} ({movie.origin_country})</span>
                            <span>• Mystery, Drama, Thriller</span>
                            <span>• {movie.runtime}</span>
                        </div>


                        <div className="flex items-center gap-4 mt-2">
                            <div className="w-16 h-16 rounded-full border-4 border-[#61d361] flex items-center justify-center text-xl font-bold">
                                {movie.vote_average}<span className="text-xs text-[#61d361]">%</span>
                            </div>
                            <p className="text-gray-400 italic">
                                They don't want you to believe what she saw.
                            </p>
                        </div>
                        <div className="mt-3">
                            <h2 className="text-xl font-semibold mb-2">Overview</h2>
                            <p className="text-gray-300 leading-relaxed">
                                {movie.overview}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            {/* <h1>Top Billed Cast</h1>
            <div className='h-40 w-full  mt-10 mb-5 grid grid-cols-12 justify-center p-2'>
                <div className='h-30 border' >
                    <img
                    className='h-full object-right rounded-2xl items-center'
                    src="https://media.themoviedb.org/t/p/w138_and_h175_face/bRC1B2VwV0wK3ElciFAK6QZf2wD.jpg" />
                </div>
            </div> */}
        </div>
    )
}

export default Section
