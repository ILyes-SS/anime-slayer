import React from "react";
import { Link } from "react-router-dom";
import { Rating } from "../../components/Hero";
import LikeButton from "../../components/LikeButton";
import { animeLink } from "../../utils/links";

const AnimeCard = ({ anime, display }) => {
  const isList = display === "list";
  return (
    <li className={"relative group " + (isList ? "rounded-xl bg-surface" : "")}>
      <Link
        to={animeLink(anime)}
        className={isList ? "flex gap-4 pr-16" : "flex flex-col gap-2"}
      >
        <div
          className={
            "overflow-hidden rounded-xl bg-surface aspect-[225/320] shrink-0 " +
            (isList ? "w-24 sm:w-28" : "")
          }
        >
          <img
            src={anime.poster}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
          />
        </div>
        <div className={"min-w-0 " + (isList ? "py-3" : "")}>
          <h2 className="font-semibold leading-snug line-clamp-2 group-hover:text-accent-soft transition-colors">
            {anime.anime_name}
          </h2>
          <p className="flex flex-wrap gap-x-3 text-sm text-muted mt-0.5">
            <Rating value={anime.rating_app} className="text-ink" />
            {anime.status === "Currently Airing" ? "Airing" : "Finished"}
            {isList ? <span>{anime.studio}</span> : null}
          </p>
          {isList ? (
            <p className="text-sm text-muted line-clamp-2 mt-2 max-w-[70ch]">
              {anime.summary}
            </p>
          ) : null}
        </div>
      </Link>
      <div className="absolute top-2 right-2">
        <LikeButton anime={anime} />
      </div>
    </li>
  );
};

export default AnimeCard;
