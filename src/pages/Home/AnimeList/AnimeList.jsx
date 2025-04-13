import { useQuery } from "@tanstack/react-query";
import React from "react";
import { supabaseGetAnimes } from "../../../utils/supabaseGetAnimes";
import AnimeCard from "./AnimeCard";
import { useUserStore } from "../../../context/userStore";
import { getUser } from "../../../utils/supabaseGetUser";

const cleanFilterValues = (value) => {
  return value ? value.split(",") : [];
};

const AnimeList = ({ searchParams, display, searchText, trending, animes }) => {
  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
  });

  const { data, error } = useQuery({
    queryKey: [
      "animes",
      animes,
      {
        order: searchParams.get("order"),
        asc: searchParams.get("asc"),
        trending: trending.name,
        status: searchParams.get("Status"),
        type: searchParams.get("Type"),
        studio: searchParams.get("Studio"),
      },
    ],
    queryFn: () =>
      supabaseGetAnimes(
        searchParams.get("order"),
        searchParams.get("asc") === "true",
        trending,
        animes,
        cleanFilterValues(searchParams.get("Status")),
        cleanFilterValues(searchParams.get("Type")),
        cleanFilterValues(searchParams.get("Studio")),
        user
      ),
  });

  const filteredAnimes = data?.filter(
    (anime) =>
      anime.english_name?.toLowerCase().includes(searchText.toLowerCase()) ||
      anime.anime_name?.toLowerCase().includes(searchText.toLowerCase())
  );

  if (error) return <h1 className="h-8">ERROR</h1>;
  return (
    <div
      className={
        "grid px-2  bg-[#182128] grid-cols-[repeat(auto-fill,minmax(125px,1fr))] gap-2 " +
        (display === "rows" ? "!flex flex-col items-start" : "")
      }
    >
      {filteredAnimes?.map((anime) => {
        return <AnimeCard key={anime.id} display={display} anime={anime} />;
      })}
    </div>
  );
};

export default AnimeList;
