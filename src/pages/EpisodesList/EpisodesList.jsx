import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { Outlet, useNavigate, useOutletContext } from "react-router-dom";
import supabase from "../../config/SupabaseClient";
import { Eye } from "lucide-react";
import ErrorMessage from "../../components/ErrorMessage";

async function getEpisodes(animeId) {
  const { data, error } = await supabase
    .from("episodes")
    .select("*")
    .eq("anime_id", animeId)
    .order("episode_num");

  if (error) throw error;

  return data;
}
async function getWatchedEpisodes(userId) {
  const { data, error } = await supabase
    .from("user_episodes")
    .select("*")
    .eq("user_id", userId)
    .eq("watched", true);

  if (error) throw error;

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
    { onConflict: ["user_id", "episode_id"] }
  );
  if (error) throw error;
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
  if (error) throw error;
  return data;
}
async function updateViews(animeId) {
  //this count how many users have this anime in their watch history
  const { count, error } = await supabase
    .from("user-anime")
    .select("*", { count: "exact", head: true })
    .not("history", "is", null)
    .eq("anime_id", animeId);
  if (error) throw error;

  const { data, error: animeError } = await supabase
    .from("anime")
    .update({ views: count })
    .eq("anime_id", animeId);

  if (animeError) throw animeError;
  return data;
}
const EpisodesList = () => {
  const [anime, user] = useOutletContext();
  const queryClient = useQueryClient();
  const {
    data: episodes,
    isLoading: episodesLoading,
    error,
  } = useQuery({
    queryKey: ["episodes", anime?.anime_id],
    queryFn: () => getEpisodes(anime?.anime_id),
  });
  const { data: watchedEpisodes, isLoading: watchedLoading } = useQuery({
    queryKey: ["watched", user?.id],
    queryFn: () => getWatchedEpisodes(user.id),
    enabled: !!user,
  });
  const watchMutation = useMutation({
    mutationFn: (episodeId) => addToWatched(user.id, episodeId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["watched"] }),
    onError: (error) => console.error("Error saving episode:", error),
  });
  const historyMutation = useMutation({
    mutationFn: async () => {
      await addToHistory(user.id, anime.anime_id);
      await updateViews(anime.anime_id); // counts the history, so it runs after
    },
    onError: (error) => console.error("Error saving history:", error),
  });

  function markWatched(episodeId) {
    if (user) watchMutation.mutate(episodeId); // nothing to save for visitors
  }

  const navigate = useNavigate();

  if (episodesLoading || watchedLoading) {
    return (
      <div className="flex text-2xl text-gray-200 gap-5 justify-center items-center flex-col mt-[10dvh]">
        ...Loading
      </div>
    );
  }
  if (error) return <ErrorMessage />;
  return (
    <main className="">
      {episodes?.map((episode) => {
        return (
          <div
            key={episode?.episode_id}
            onClick={() => {
              markWatched(episode.episode_id);
              if (user) historyMutation.mutate();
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
      })}
      <Outlet context={[episodes, markWatched]} />
    </main>
  );
};

export default EpisodesList;
