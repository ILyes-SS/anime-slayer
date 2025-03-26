import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";

const Episode = () => {
  const episodes = useOutletContext();
  const { episodeNumString, animeName } = useParams();
  const navigate = useNavigate();

  const episodeNum = Number(episodeNumString);
  const episode = episodes?.find((epi) => epi?.episode_num == episodeNum);

  return (
    <div className="absolute inset-0 z-10 h-[100dvh] bg-[#182128]  ">
      <header className="bg-[#262E39] text-gray-200 py-3 px-4 flex items-center justify-between">
        <ArrowLeft className="cursor-pointer" onClick={() => navigate(-1)} />
        <h1 className="text-xl ">Episode: {episode?.episode_num} </h1>
        <div className="mr-2 flex">
          {episodeNum - 1 !== 0 ? (
            <ChevronLeft
              onClick={() =>
                navigate(`/animePage/${animeName}/episodes/${episodeNum - 1}`)
              }
            />
          ) : null}
          {episodeNum + 1 <= episodes?.length ? (
            <ChevronRight
              onClick={() =>
                navigate(`/animePage/${animeName}/episodes/${episodeNum + 1}`)
              }
            />
          ) : null}
        </div>{" "}
      </header>
    </div>
  );
};

export default Episode;
