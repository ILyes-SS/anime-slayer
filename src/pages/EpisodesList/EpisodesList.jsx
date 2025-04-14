import { useMutation, useQuery } from "@tanstack/react-query";
import React from "react";
import { Outlet, useNavigate, useOutletContext } from "react-router-dom";
import supabase from "../../config/SupabaseClient";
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
async function getWatchedEpisodes(userId) {
  const { data, error } = await supabase
    .from("user_episodes")
    .select("*")
    .eq("user_id", userId)
    .eq("watched", true);

  if (error) {
    console.log(error.message);
    return null;
  }

  return data;
}
async function addToWatched(userId, episodeId) {
  const { data, error } = await supabase.from("user_episodes").upsert(
    [
      {
        user_id: userId,
        episode_id: episodeId,
        watched: true,
      },
    ],
    { onConflict: ["user_id", "episode_id"] } // unique stuff you need to add a sql constraint
  );
  if (error) {
    console.log(error.message);
    return;
  }
  return data;
}
async function addToHistory(userId, animeId) {
  const { data, error } = await supabase.from("user-anime").upsert(
    [
      {
        user_id: userId,
        anime_id: animeId,
        history: new Date().toISOString(),
      },
    ],
    { onConflict: ["user_id", "anime_id"] } // unique stuff you need to add a sql constraint
  );
  if (error) {
    console.log(error.message);
    return;
  }
  return data;
}
const EpisodesList = () => {
  const [anime, user] = useOutletContext();
  const { data: episodes } = useQuery({
    queryKey: ["episodes", anime?.anime_id],
    queryFn: () => getEpisodes(anime?.anime_id),
  });
  const { data: watchedEpisodes, isLoading } = useQuery({
    queryKey: ["episodes", "watched", anime?.anime_id],
    queryFn: () => getWatchedEpisodes(user?.id),
  });
  const watchMutation = useMutation({
    mutationFn: (episodeId) => addToWatched(user?.id, episodeId),
  });
  const historyMutation = useMutation({
    mutationFn: () => addToHistory(user?.id, anime?.anime_id),
  });

  const navigate = useNavigate();

  console.log(user?.id);
  console.log("these are the episodes: ", episodes);
  console.log("these are the watched episodes: ", watchedEpisodes);

  if (isLoading) {
    return (
      <div className="flex text-2xl text-gray-200 gap-5 justify-center items-center flex-col mt-[10dvh]">
        ...Loading
      </div>
    );
  }
  return (
    <main className="">
      {episodes?.map((episode) => {
        return (
          <div
            onClick={() => {
              watchMutation.mutate(episode?.episode_id);
              historyMutation.mutate();
              navigate(`${episode.episode_num}`);
            }}
            className="flex hover:cursor-pointer px-3 py-1 text-gray-200 items-center justify-between"
          >
            <p>Episode: {episode.episode_num}</p>
            <Eye
              className={
                watchedEpisodes?.some(
                  (animeEpisod) =>
                    animeEpisod?.episode_id == episode?.episode_id
                )
                  ? "text-blue-500"
                  : ""
              }
            />
          </div>
        );

        // <Episode key={episode.id} episode={episode} />;
      })}
      <Outlet context={episodes} />
    </main>
  );
};

export default EpisodesList;
