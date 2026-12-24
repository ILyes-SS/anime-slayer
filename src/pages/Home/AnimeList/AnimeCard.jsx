import { Star } from "lucide-react";
import { motion } from "motion/react";
import React from "react";
import { useNavigate } from "react-router-dom";

const childVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};
const AnimeCard = ({ anime, display, small }) => {
  const navigate = useNavigate();
  function redirectAnime() {
    navigate(`/animePage/${encodeURIComponent(anime.anime_name)}/description`);
  }
  return (
    <>
      <motion.div
        variants={childVariants}
        onClick={redirectAnime}
        className={
          "flex cursor-pointer flex-col gap-2 justify-center  text-[#adafb1]  " +
          (display == "rows" ? "!flex-row w-[100%] sm:text-md md:text-xl " : "")
        }
      >
        <img
          className={
            "h-[70%]  max-w-[200px]  " +
            (display == "rows"
              ? "sm:!h-[250px] !h-[132px] aspect-13/17 "
              : " ") +
            (anime.status ? " " : "!w-[clamp(100px,30dvh,500px)] ") +
            (small ? " self-center" : "")
          }
          src={anime.poster}
          alt=""
        />
        <div className="w-[100%]">
          <h1
            className={
              display == "rows"
                ? ""
                : "overflow-hidden whitespace-nowrap overflow-ellipsis   "
            }
          >
            {anime.anime_name}
          </h1>
          <div className="flex gap-1.5  items-center">
            <p className="">{anime?.status?.split(" ")[0]}</p>
            <div className="flex items-center">
              {" "}
              {anime.status ? (
                <>
                  {" "}
                  <Star size={18} color="orange" fill="orange" />{" "}
                  {anime?.rating_app?.toFixed(2)}{" "}
                </>
              ) : null}
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default AnimeCard;
