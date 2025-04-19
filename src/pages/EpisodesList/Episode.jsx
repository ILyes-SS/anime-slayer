import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";

const Episode = () => {
  const [episodes, watchMutation] = useOutletContext();
  const { episodeNumString, animeName } = useParams();
  const navigate = useNavigate();

  const episodeNum = Number(episodeNumString);
  const episode = episodes?.find((epi) => epi?.episode_num == episodeNum);

  return (
    <div className="absolute flex flex-col inset-0 z-10 h-[100dvh] bg-[#182128]  ">
      <header className="bg-[#262E39] text-gray-200 py-3 px-4 flex items-center justify-between">
        <ArrowLeft className="cursor-pointer" onClick={() => navigate(-1)} />
        <h1 className="text-xl ">Episode: {episode?.episode_num} </h1>
        <div className="mr-2 flex">
          {episodeNum - 1 !== 0 ? (
            <ChevronLeft
              className="hover:cursor-pointer"
              onClick={() => {
                const prevEpisode = episodes?.find(
                  (epi) => epi?.episode_num === episodeNum - 1
                );
                watchMutation.mutate(prevEpisode?.episode_id);
                navigate(`/animePage/${animeName}/episodes/${episodeNum - 1}`, {
                  replace: true,
                });
              }}
            />
          ) : null}
          {episodeNum + 1 <= episodes?.length ? (
            <ChevronRight
              className="hover:cursor-pointer"
              onClick={() => {
                const nextEpisode = episodes?.find(
                  (epi) => epi?.episode_num === episodeNum + 1
                );
                watchMutation.mutate(nextEpisode?.episode_id);
                navigate(`/animePage/${animeName}/episodes/${episodeNum + 1}`, {
                  replace: true, // so that the back button takes me directly out the episodes pages
                });
              }}
            />
          ) : null}
        </div>{" "}
      </header>
      <main className="flex py-3 flex-1 items-center justify-center">
        <video
          className="w-[max(250px,70dvw)]"
          src={episode.video}
          controls
        ></video>
      </main>
    </div>
  );
};

export default Episode;
