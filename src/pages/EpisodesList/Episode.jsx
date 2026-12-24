import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";
import NotFound from "../../components/NotFound";
import { useGoBack } from "../../utils/useGoBack";

const Episode = () => {
  const [episodes, markWatched] = useOutletContext();
  const { episodeNumString } = useParams();
  const navigate = useNavigate();
  const goBack = useGoBack("..");

  const index = episodes.findIndex(
    (epi) => epi.episode_num === Number(episodeNumString)
  );
  const episode = episodes[index];
  const prevEpisode = episodes[index - 1];
  const nextEpisode = episode && episodes[index + 1];

  function goTo(target) {
    markWatched(target.episode_id);
    // replace so that the back button takes me directly out the episodes pages
    navigate(`../${target.episode_num}`, { replace: true });
  }

  return (
    <div className="fixed flex flex-col inset-0 z-10 bg-[#182128] overflow-auto">
      <header className="bg-[#262E39] text-gray-200 py-3 px-4 flex items-center justify-between">
        <button aria-label="Back" className="cursor-pointer" onClick={goBack}>
          <ArrowLeft />
        </button>
        <h1 className="text-xl ">Episode: {episodeNumString} </h1>
        <div className="mr-2 flex min-w-12">
          {prevEpisode ? (
            <button
              aria-label="Previous episode"
              className="cursor-pointer"
              onClick={() => goTo(prevEpisode)}
            >
              <ChevronLeft />
            </button>
          ) : null}
          {nextEpisode ? (
            <button
              aria-label="Next episode"
              className="cursor-pointer ml-auto"
              onClick={() => goTo(nextEpisode)}
            >
              <ChevronRight />
            </button>
          ) : null}
        </div>
      </header>
      {episode ? (
        <main className="flex py-3 flex-1 items-center justify-center">
          <video
            key={episode.episode_id}
            className="w-[max(250px,70dvw)]"
            src={episode.video}
            controls
          ></video>
        </main>
      ) : (
        <NotFound what="Episode" />
      )}
    </div>
  );
};

export default Episode;
