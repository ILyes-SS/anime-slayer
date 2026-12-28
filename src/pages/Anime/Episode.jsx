import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorMessage from "../../components/ErrorMessage";
import NotFound from "../../components/NotFound";
import { animeLink } from "../../utils/links";
import {
  useEpisodes,
  useSaveAnime,
  useSaveWatched,
  useUser,
} from "../../utils/queries";
import { EpisodeList } from "./Episodes";
import { useAnime } from "./useAnime";

const Player = ({ src }) => {
  const [failed, setFailed] = useState(!src);
  if (failed)
    return (
      <div className="aspect-video rounded-xl bg-black grid place-content-center text-center p-4">
        <p className="font-semibold">This video isn't available</p>
        <p className="text-muted text-sm">Try another episode.</p>
      </div>
    );
  return (
    <video
      className="w-full aspect-video max-h-[85dvh] rounded-xl bg-black"
      src={src}
      controls
      playsInline
      // it may have failed before React was ready
      ref={(video) => {
        if (video?.error) setFailed(true);
      }}
      onError={() => setFailed(true)}
    ></video>
  );
};

const Episode = () => {
  const { anime, isLoading, error } = useAnime();
  const episodesQuery = useEpisodes(anime?.anime_id);
  const episodeNum = Number(useParams().episodeNum);
  const { data: user } = useUser();
  const { mutate: saveWatched } = useSaveWatched();
  const { mutate: saveAnime } = useSaveAnime();

  const episodes = episodesQuery.data ?? [];
  const index = episodes.findIndex((e) => e.episode_num === episodeNum);
  const episode = episodes[index];

  // Opening an episode marks it as watched and adds the anime to the history
  const userId = user?.id;
  const episodeId = episode?.episode_id;
  const animeId = anime?.anime_id;
  useEffect(() => {
    if (!userId || !episodeId) return;
    saveWatched({ episode_id: episodeId, watched: true });
    saveAnime({ anime_id: animeId, history: new Date().toISOString() });
  }, [userId, episodeId, animeId, saveWatched, saveAnime]);

  if (error || episodesQuery.isLoadingError) return <ErrorMessage />;
  if (isLoading || episodesQuery.isLoading || (!episode && episodesQuery.isFetching))
    return <div className="aspect-video rounded-xl bg-surface animate-pulse" />;
  if (!anime) return <NotFound what="Anime" />;
  if (!episode) return <NotFound what="Episode" />;

  const previous = episodes[index - 1];
  const next = episodes[index + 1];
  const link = (e) => animeLink(anime, `episodes/${e.episode_num}`);

  return (
    <div className="grid lg:grid-cols-[1fr_18rem] gap-6">
      <title>{`${anime.anime_name}, episode ${episodeNum} | Anime Slayer`}</title>
      <div className="flex flex-col gap-4 min-w-0">
        <Link
          to={animeLink(anime, "episodes")}
          className="inline-flex items-center gap-2 text-muted hover:text-ink self-start min-h-9"
        >
          <ArrowLeft size={18} className="shrink-0" /> {anime.anime_name}
        </Link>
        <Player key={episodeId} src={episode.video} />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-3xl">Episode {episodeNum}</h1>
          {/* replace, so that the back button leaves the player */}
          <div className="flex gap-2">
            {previous ? (
              <Link to={link(previous)} replace className="btn-quiet">
                <ChevronLeft size={18} /> Previous
              </Link>
            ) : null}
            {next ? (
              <Link to={link(next)} replace className="btn-primary">
                Next <ChevronRight size={18} />
              </Link>
            ) : null}
          </div>
        </div>
      </div>
      <section aria-label="All episodes" className="lg:pt-13">
        <EpisodeList anime={anime} episodes={episodes} currentNum={episodeNum} />
      </section>
    </div>
  );
};

export default Episode;
