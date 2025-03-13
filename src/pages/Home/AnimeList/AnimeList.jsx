import { useQuery } from "@tanstack/react-query";
import React from "react";
import { supabaseGetAnimes } from "../../../utils/supabaseGetAnimes";
import AnimeCard from "./AnimeCard";

const AnimeList = ({ searchParams, display, searchText, trending }) => {
  const { data, error } = useQuery({
    queryKey: [
      "animes",
      {
        order: searchParams.get("order"),
      },
      { asc: searchParams.get("asc") === "true" },
      trending.name,
    ],
    queryFn: () =>
      supabaseGetAnimes(
        searchParams.get("order"),
        searchParams.get("asc") === "true",
        trending
      ),
  });

  const filteredAnimes = data?.filter(
    (anime) =>
      anime.english_name.toLowerCase().includes(searchText.toLowerCase()) ||
      anime.anime_name.toLowerCase().includes(searchText.toLowerCase())
  );

  if (error) return <h1 className="h-8">ERROR</h1>;
  return (
    <div
      className={
        "grid px-6 bg-[#182128] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4 " +
        (display == "rows" ? "!flex flex-col items-start" : "")
      }
    >
      {filteredAnimes?.map((anime) => {
        return <AnimeCard display={display} anime={anime} />;
      })}
    </div>
  );
};

export default AnimeList;
