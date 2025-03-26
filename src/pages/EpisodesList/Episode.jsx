import React from "react";
import { useOutletContext, useParams } from "react-router-dom";

const Episode = () => {
  const episodes = useOutletContext();
  const { episodeNum } = useParams();

  const episode = episodes.find((epi) => epi.episode_num == episodeNum);

  return (
    <div className="absolute inset-0 z-10 h-[100dvh] bg-[#262E39] ">
      <header>
        <p> {episode.episode_num} </p>
        <p> {episode.episode_id} </p>
      </header>
    </div>
  );
};

export default Episode;
