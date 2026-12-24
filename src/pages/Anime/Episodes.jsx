import { Eye, Play } from "lucide-react";
import React from "react";
import { Link, useOutletContext } from "react-router-dom";
import ErrorMessage from "../../components/ErrorMessage";
import Message from "../../components/Message";
import { useEpisodes, useSaveWatched, useWatched } from "../../utils/queries";
import { animeLink } from "../../utils/links";
import { useRequireUser } from "../../utils/useRequireUser";

export const EpisodeList = ({ anime, episodes, currentNum }) => {
  const watched = useWatched();
  const save = useSaveWatched();
  const requireUser = useRequireUser();

  return (
    <ul className="flex flex-col gap-2">
      {episodes.map((episode) => {
        const isWatched = watched.has(episode.episode_id);
        const isCurrent = episode.episode_num === currentNum;
        return (
          <li
            key={episode.episode_id}
            className={
              "flex items-center rounded-lg transition-colors " +
              (isCurrent ? "bg-raised" : "bg-surface hover:bg-raised")
            }
          >
            <Link
              to={animeLink(anime, `episodes/${episode.episode_num}`)}
              replace={currentNum !== undefined}
              aria-current={isCurrent ? "page" : undefined}
              className="flex grow items-center gap-3 min-h-12 px-4 font-medium"
            >
              <Play
                size={16}
                className={isCurrent ? "text-accent-soft fill-accent-soft" : "text-muted"}
              />
              Episode {episode.episode_num}
            </Link>
            <button
              aria-label={`Episode ${episode.episode_num} watched`}
              aria-pressed={isWatched}
              title={isWatched ? "Mark as not watched" : "Mark as watched"}
              className={
                "flex items-center gap-2 min-h-12 px-4 text-sm " +
                (isWatched ? "text-accent-soft" : "text-muted hover:text-ink")
              }
              onClick={() =>
                requireUser(() =>
                  save.mutate({
                    episode_id: episode.episode_id,
                    watched: !isWatched,
                  })
                )
              }
            >
              {isWatched ? "Watched" : null}
              <Eye size={20} />
            </button>
          </li>
        );
      })}
    </ul>
  );
};

const Episodes = () => {
  const anime = useOutletContext();
  const { data: episodes, isLoading, isLoadingError } = useEpisodes(anime.anime_id);

  if (isLoadingError) return <ErrorMessage />;
  if (isLoading) return <div className="h-40 rounded-lg bg-surface animate-pulse" />;
  if (episodes.length === 0)
    return <Message title="No episodes yet" text="Check back later." />;
  return <EpisodeList anime={anime} episodes={episodes} />;
};

export default Episodes;
