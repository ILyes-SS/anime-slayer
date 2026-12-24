import { Play, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useEpisodes, useWatched } from "../utils/queries";
import { animeLink } from "../utils/links";
import LikeButton from "./LikeButton";

const WatchButton = ({ anime }) => {
  const { data: episodes } = useEpisodes(anime.anime_id);
  const watched = useWatched();
  if (!episodes?.length) return null;

  const next =
    episodes.find((episode) => !watched.has(episode.episode_id)) ?? episodes[0];
  return (
    <Link
      to={animeLink(anime, `episodes/${next.episode_num}`)}
      className="btn-primary"
    >
      <Play size={18} fill="currentColor" /> Watch episode {next.episode_num}
    </Link>
  );
};

/** Large anime banner. `children` replaces the summary under the title. */
const Hero = ({ anime, label, isLink, children }) => {
  const details = [
    anime.status,
    anime.season,
    anime.type,
    anime.episodes_num && `${anime.episodes_num} episodes`,
    anime.audience_age,
  ].filter(Boolean);

  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-surface">
      <img
        src={anime.poster}
        alt=""
        className="absolute inset-0 -z-10 size-full object-cover scale-125 blur-2xl opacity-35"
      />
      <div className="flex gap-4 sm:gap-8">
        <img
          src={anime.poster}
          alt=""
          className="slash [--cut:1.5rem] sm:[--cut:2.5rem] w-32 sm:w-48 xl:w-60 min-h-44 sm:min-h-[273px] xl:min-h-[341px] shrink-0 object-cover"
        />
        <div className="py-4 sm:py-8 pr-4 sm:pr-8 min-w-0 flex flex-col gap-2 sm:gap-3 justify-center">
          {label ? (
            <p className="text-accent-soft font-semibold text-sm sm:text-base">{label}</p>
          ) : null}
          <h1 className="font-display text-2xl min-[375px]:text-3xl sm:text-4xl xl:text-6xl leading-[0.95] text-balance">
            {isLink ? (
              <Link to={animeLink(anime)} className="hover:text-accent-soft">
                {anime.anime_name}
              </Link>
            ) : (
              anime.anime_name
            )}
          </h1>
          {anime.english_name && anime.english_name !== anime.anime_name ? (
            <p className="text-ink/80 -mt-1">{anime.english_name}</p>
          ) : null}
          <p className="text-sm sm:text-base text-ink/75">{details.join(", ")}</p>
          <div className="hidden sm:flex flex-col gap-4">
            {children ?? (
              <p className="text-ink/85 max-w-[60ch] line-clamp-3">{anime.summary}</p>
            )}
            <div className="flex flex-wrap gap-3">
              <WatchButton anime={anime} />
              <LikeButton anime={anime} withLabel />
            </div>
          </div>
        </div>
      </div>
      {/* On phones the actions get the full width under the poster */}
      <div className="sm:hidden flex flex-col gap-4 p-4">
        {children}
        <div className="flex gap-3 *:grow">
          <WatchButton anime={anime} />
          <LikeButton anime={anime} withLabel />
        </div>
      </div>
    </section>
  );
};

export const Rating = ({ value, className = "" }) => (
  <span className={"inline-flex items-center gap-1 font-semibold " + className}>
    <Star
      size={16}
      className={value == null ? "text-muted" : "text-star fill-star"}
      aria-hidden
    />
    {value?.toFixed(2) ?? "Not rated"}
  </span>
);

export default Hero;
