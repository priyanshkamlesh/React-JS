import React, { useState } from "react";
import {img_path} from "../Utils/image"
import { Navigate, useNavigate } from "react-router-dom";

const Card = ({ data }) => {
  const percentage = Math.round(data.vote_average * 10);

  const section = useNavigate();

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const handleSection = (id) => (
    section(`/movie/${id}` , {state : id})
  )

  return (
    <div 
    onClick={()=>handleSection(data.id)}
    className="w-44 shrink-0 flex flex-col cursor-pointer hover:scale-105 duration-500">
      {/* Image Section */}
      <div className="relative w-full h-60 rounded-xl">
        <img
          className="h-full w-full object-cover rounded-xl"
          src={img_path + data.poster_path}
          alt={data.original_title || data.name}
        />

        {/* Circle Rating */}
        <div className="absolute -bottom-5 left-3">
          <svg className="h-10 w-10 -rotate-90">
            <circle
              cx="20"
              cy="20"
              r={radius}
              stroke="#1f2937"
              strokeWidth="2"
              fill="none"
            />
            <circle
              cx="20"
              cy="20"
              r={radius}
              stroke="#eab308"
              strokeWidth="2"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center bg-[#081C22] rounded-full m-[3px]">
            <h1 className="font-semibold text-[12px] text-white">
              {percentage}%
            </h1>
          </div>
        </div>
      </div>

      {/* Info Section */}
      <div className="flex flex-col flex-1 mt-6 mb-7">
        <h2 className="text-sm font-semibold leading-tight line-clamp-2 hover:text-[#23B8D6] duration-100">
          {data.original_title || data.name}
        </h2>
        <p className="mt-1 text-xs hover:font-bold ">
          {data.release_date || data.first_air_date || "—"}
        </p>
      </div>
    </div>
  );
};

export default Card;