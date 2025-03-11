import { Star } from "lucide-react";
import React from "react";

const AnimeCard = ({ anime, display }) => {
  return (
    <div
      className={
        "flex flex-col gap-2 justify-center items-center text-[#adafb1]  " +
        (display == "rows" ? "!flex-row" : "")
      }
    >
      <img
        className={"h-[70%] " + (display == "rows" ? "!max-h-[150px]" : "")}
        src={anime.poster}
        alt=""
      />
      <div>
        <h1>{anime.anime_name}</h1>
        <div className="flex gap-1.5 items-center">
          <p>{anime.status.split(" ")[0]}</p>
          <div className="flex items-center">
            {" "}
            <Star size={18} color="orange" fill="orange" /> {anime.rating_app}{" "}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeCard;
