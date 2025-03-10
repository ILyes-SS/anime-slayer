import { useQuery } from "@tanstack/react-query";
import React from "react";
import { supabaseGetAnimes } from "../../../utils/supabaseGetAnimes";
import AnimeCard from "./AnimeCard";

const AnimeList = ({ searchParams, animes, display, searchText }) => {
  const { data, error } = useQuery({
    queryKey: ["animes"],
    queryFn: supabaseGetAnimes,
  });

  //   const filteredAnimes = data?.filter((anime) =>
  //     anime.english_name.includes(searchText)
  //   );

  if (error) return <h1 className="h-8">ERROR</h1>;
  return (
    <div className="grid px-6 bg-[#182128] grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
      {data?.map((anime) => {
        return <AnimeCard anime={anime} />;
      })}
    </div>
  );
};

export default AnimeList;
