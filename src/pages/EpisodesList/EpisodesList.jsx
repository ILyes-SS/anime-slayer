import { useQuery } from "@tanstack/react-query";
import React from "react";
import { Outlet, useNavigate, useOutletContext } from "react-router-dom";
import supabase from "../../config/SupabaseClient";
import Episode from "./Episode";
import { Eye } from "lucide-react";

async function getEpisodes(animeId) {
  const { data, error } = await supabase
    .from("episodes")
    .select("*")
    .eq("anime_id", animeId)
    .order("episode_num");

  if (error) {
    console.log(error.message);
    return null;
  }

  return data;
}

const EpisodesList = () => {
  const anime = useOutletContext();
  const { data: episodes } = useQuery({
    queryKey: ["episodes", anime?.anime_id],
    queryFn: () => getEpisodes(anime?.anime_id),
  });
  const navigate = useNavigate();

  console.log(episodes);

  return (
    <main className="relative">
      {episodes?.map((episode) => {
        return (
          <div
            onClick={() => navigate(`${episode.episode_num}`)}
            className="flex hover:cursor-pointer px-3 py-1 text-gray-200 items-center justify-between"
          >
            <p>Episode: {episode.episode_num}</p>
            <Eye className={""} />
          </div>
        );

        // <Episode key={episode.id} episode={episode} />;
      })}
      <Outlet context={episodes} />
    </main>
  );
};

export default EpisodesList;
