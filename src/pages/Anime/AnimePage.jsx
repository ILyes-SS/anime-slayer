import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import ErrorMessage from "../../components/ErrorMessage";
import Hero, { Rating } from "../../components/Hero";
import NotFound from "../../components/NotFound";
import { animeLink } from "../../utils/links";
import { useRatingCount } from "../../utils/queries";
import { useAnime } from "./useAnime";
import YourRating from "./YourRating";

const tab = ({ isActive }) =>
  "py-3 font-semibold border-b-2 transition-colors " +
  (isActive
    ? "border-accent-soft text-ink"
    : "border-transparent text-muted hover:text-ink");

const AnimePage = () => {
  const { anime, isLoading, error } = useAnime();
  const { data: ratingCount } = useRatingCount(anime?.anime_id);

  if (error) return <ErrorMessage />;
  if (isLoading)
    return <div className="h-96 rounded-2xl bg-surface animate-pulse" />;
  if (!anime) return <NotFound what="Anime" />;

  return (
    <div className="flex flex-col gap-4">
      <title>{`${anime.anime_name} | Anime Slayer`}</title>
      <Hero anime={anime}>
        <dl className="flex flex-wrap gap-x-8 gap-y-3">
          <div>
            <dt className="text-sm text-ink/75">Our users</dt>
            <dd>
              <Rating value={anime.rating_app} className="text-lg" />{" "}
              {ratingCount ? (
                <span className="text-sm text-ink/75">
                  from {ratingCount} {ratingCount === 1 ? "rating" : "ratings"}
                </span>
              ) : null}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-ink/75">MyAnimeList</dt>
            <dd>
              <Rating value={anime.rating_MAL} className="text-lg" />
            </dd>
          </div>
        </dl>
        <YourRating anime={anime} ratingCount={ratingCount} />
      </Hero>
      <nav aria-label="Anime" className="flex gap-6 border-b border-raised">
        <NavLink to={animeLink(anime)} replace preventScrollReset className={tab}>
          Description
        </NavLink>
        <NavLink to={animeLink(anime, "episodes")} replace preventScrollReset className={tab}>
          Episodes
        </NavLink>
      </nav>
      <Outlet context={anime} />
    </div>
  );
};

export default AnimePage;
