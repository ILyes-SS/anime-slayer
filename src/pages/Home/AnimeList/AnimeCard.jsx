import { Star } from "lucide-react";
import React from "react";

const AnimeCard = ({ anime }) => {
  return (
    <div className="flex flex-col gap-2 justify-center items-center text-[#adafb1]">
      <img className="h-[70%]" src={anime.poster} alt="" />
      <h1>{anime.anime_name}</h1>
      <div className="flex gap-1.5 items-center">
        <p>{anime.status.split(" ")[0]}</p>
        <div className="flex items-center">
          {" "}
          <Star size={18} color="orange" fill="orange" /> {anime.rating_app}{" "}
        </div>
      </div>
    </div>
  );
};

export default AnimeCard;
