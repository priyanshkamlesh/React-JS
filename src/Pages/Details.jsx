import React, { useEffect, useState } from 'react'
import Navbar from '../Components/Navbar'
import { useLocation } from 'react-router-dom'
import axios from '../Utils/axios'
import { cover_img_path, img_path } from '../Utils/image'

const Section = () => {

    const location = useLocation()
    const [tv, setTv] = useState({})

    async function fetchPartTV() {
        try {
            const res = await axios.get(`/tv/${location.state}?language=en-US`)

            console.log(res.data);
            setTv(res.data)

        } catch (error) {
            console.log(error);

        }
    }

    useEffect(() => {
        fetchPartTV()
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
                        backgroundImage: tv.backdrop_path
                            ? `url(${cover_img_path + tv.backdrop_path})`
                            : "none"
                    }}
                ></div>

                    <div className="flex flex-col items-center">
                        <img
                            className="rounded-lg shadow-lg w-72"
                            src={img_path + tv.poster_path}
                        />
                        <div className="bg-[#e50914] w-full text-center mt-4 rounded-lg py-2 cursor-pointer font-semibold text-sm">
                            Now Streaming • Watch Now
                        </div>
                    </div>


                    <div className="flex flex-col text-white gap-4 w-full">
                        <h1 className="text-4xl font-bold">
                            {tv.name}{" "}
                            <span className="text-gray-400 text-3xl">({tv.first_air_date})</span>
                        </h1>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                            <span className="bg-[#1f2a44] px-2 py-1 rounded-md text-xs font-bold">
                                U/A 16+
                            </span>
                            <span>{tv.first_air_date} ({tv.origin_country})</span>
                            <span>• Mystery, Drama, Thriller</span>
                            <span>• {tv.episode_run_time[0]}</span>
                        </div>


                        <div className="flex items-center gap-4 mt-2">
                            <div className="w-16 h-16 rounded-full border-4 border-[#61d361] flex items-center justify-center text-xl font-bold">
                                {tv.vote_average}<span className="text-xs text-[#61d361]">%</span>
                            </div>
                            <p className="text-gray-400 italic">
                                {tv.tagline}
                            </p>
                        </div>

                        <div className="mt-3">
                            <h2 className="text-xl font-semibold mb-2">Overview</h2>
                            <p className="text-gray-300 leading-relaxed">
                                {tv.overview}
                            </p>
                        </div>
                        <div className="mt-6 bg-gray-800 p-4 rounded-lg shadow-lg flex items-center gap-4">
                            <span className="font-semibold text-gray-200">
                                Want to upload this project to your GitHub account?
                            </span>
                            <a
                                href="https://github.com/new"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#24292F] text-white px-4 py-2 rounded hover:bg-[#333] transition"
                            >
                                Create New Repo on GitHub
                            </a>
                        </div>
                        {/* 
                            You can customize and use the above section or remove it
                            when you are done!
                        */}
                    </div>
                </div>
            </div>
            <h1>Top Billed Cast</h1>
            <div className='h-40 w-full  mt-10 mb-5 grid grid-cols-12 justify-center p-2'>
                <div className='h-30 border' >
                    <img
                    className='h-full object-right rounded-2xl items-center'
                    src="https://media.themoviedb.org/t/p/w138_and_h175_face/bRC1B2VwV0wK3ElciFAK6QZf2wD.jpg" />
                </div>
            </div>
        </div>
    )
}

export default Section
