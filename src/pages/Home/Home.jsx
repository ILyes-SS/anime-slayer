import React, { useState } from "react";
import { Link, useLocation, useParams, useSearchParams } from "react-router-dom";
import ErrorMessage from "../../components/ErrorMessage";
import Hero from "../../components/Hero";
import Message from "../../components/Message";
import NotFound from "../../components/NotFound";
import { listAnimes } from "../../utils/listAnimes";
import { useAnimes, useSaved } from "../../utils/queries";
import AnimeCard from "./AnimeCard";
import Toolbar from "./Toolbar";

const titles = { all: "Browse", favorites: "Favorites", history: "History" };
const empty = {
  favorites: "Tap the heart on an anime to keep it here.",
  history: "Episodes you watch will show up here.",
};

const Home = () => {
  const { list } = useParams();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [display, setDisplay] = useState(
    () => localStorage.getItem("display") ?? "grid"
  );
  const animesQuery = useAnimes();
  const { user, saved, isLoading: savedLoading, error: savedError } = useSaved();

  if (!Object.hasOwn(titles, list)) return <NotFound />;

  const isAll = list === "all";
  const title = <title>{`${titles[list]} | Anime Slayer`}</title>;

  if (!isAll && !user && !savedLoading)
    return (
      <Message
        title={`Log in to see your ${titles[list].toLowerCase()}`}
        text="Your likes, ratings and watched episodes are saved to your account."
      >
        {title}
        <Link className="btn-primary" to="/login" state={{ from: location }}>
          Log in
        </Link>
      </Message>
    );
  if (animesQuery.isLoadingError || (!isAll && savedError)) return <ErrorMessage />;

  const isLoading = animesQuery.isLoading || (!isAll && savedLoading);
  const animes = listAnimes(animesQuery.data ?? [], saved, list, searchParams);
  const isFiltered = searchParams.size > 0;

  let hero, last;
  if (isAll && !isFiltered && !isLoading && !savedLoading && animes.length > 0) {
    [last] = listAnimes(animesQuery.data, saved, "history", searchParams);
    const popular = animes.reduce((a, b) => (b.views > a.views ? b : a));
    hero = (
      <Hero
        anime={last ?? popular}
        label={last ? "Continue watching" : "Most watched"}
        isLink
      />
    );
  }

  function changeDisplay(value) {
    setDisplay(value);
    localStorage.setItem("display", value);
  }

  return (
    <div className="flex flex-col gap-6">
      {title}
      <Toolbar
        title={titles[list]}
        isHistory={list === "history"}
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        display={display}
        setDisplay={changeDisplay}
      />
      {hero ? <div className={last ? "" : "visitor-only"}>{hero}</div> : null}
      {/* keeps the page from jumping while the banner loads */}
      {isAll && !isFiltered && !hero && (isLoading || savedLoading) ? (
        <div className="h-64 sm:h-[273px] xl:h-[341px] rounded-2xl bg-surface animate-pulse" />
      ) : null}
      {!isLoading && animes.length === 0 ? (
        isFiltered ? (
          <Message title="No anime matches" text="Try another name or fewer filters.">
            <button className="btn-quiet" onClick={() => setSearchParams({})}>
              Clear search and filters
            </button>
          </Message>
        ) : (
          <Message
            title="Nothing here yet"
            text={empty[list]}
            image="/images/emptyBox.png"
          >
            {isAll ? null : (
              <Link className="btn-primary" to="/animes/all">
                Browse animes
              </Link>
            )}
          </Message>
        )
      ) : (
        <ul
          aria-busy={isLoading}
          className={
            display === "list"
              ? "flex flex-col gap-3"
              : "grid gap-x-4 gap-y-6 grid-cols-2 min-[480px]:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
          }
        >
          {isLoading
            ? Array.from({ length: 5 }, (_, i) => (
                <li
                  key={i}
                  className={
                    "rounded-xl bg-surface animate-pulse " +
                    (display === "list" ? "h-36" : "aspect-[225/380]")
                  }
                />
              ))
            : animes.map((anime) => (
                <AnimeCard key={anime.anime_id} anime={anime} display={display} />
              ))}
        </ul>
      )}
    </div>
  );
};

export default Home;
