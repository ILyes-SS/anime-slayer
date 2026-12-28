import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import supabase, { getAuth } from "../config/SupabaseClient";
import { showToast } from "./toast";

async function run(query) {
  const { data, error, count } = await query;
  if (error) throw error;
  return data ?? count;
}

export function useUser() {
  return useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const { data } = await (await getAuth()).getSession();
      return data.session?.user ?? null;
    },
    staleTime: Infinity, // getAuth keeps it up to date
  });
}

// ponytail: loads every anime once so that search, filters and favorites are
// instant. Supabase returns at most 1000 rows; paginate before reaching that.
export function useAnimes() {
  return useQuery({
    queryKey: ["animes"],
    queryFn: () => run(supabase.from("anime").select().order("anime_id")),
  });
}

export function useEpisodes(animeId) {
  return useQuery({
    queryKey: ["episodes", animeId],
    queryFn: () =>
      run(
        supabase
          .from("episodes")
          .select()
          .eq("anime_id", animeId)
          .order("episode_num")
      ),
    enabled: !!animeId,
  });
}

export function useRatingCount(animeId) {
  return useQuery({
    queryKey: ["ratingCount", animeId],
    queryFn: () =>
      run(
        supabase
          .from("user-anime")
          .select("*", { count: "exact", head: true })
          .not("rating", "is", null)
          .eq("anime_id", animeId)
      ),
    enabled: !!animeId,
  });
}

export const recommandsQuery = () =>
  supabase.from("recommand").select(`
    explanation,
    loved:anime!recommand_loved_id_fkey(anime_name, poster),
    will_love:anime!recommand_will_love_id_fkey(anime_name, poster)
  `);

export function useRecommands() {
  return useQuery({
    queryKey: ["recommands"],
    queryFn: () => run(recommandsQuery()),
  });
}

/** The user's likes, ratings and history as a Map of anime id -> row */
export function useSaved() {
  const { data: user, isLoading: userLoading } = useUser();
  const query = useQuery({
    queryKey: ["saved", user?.id],
    queryFn: () =>
      run(
        supabase
          .from("user-anime")
          .select("anime_id, liked, rating, history")
          .eq("user_id", user.id)
      ),
    enabled: !!user,
  });
  return {
    user,
    saved: new Map(query.data?.map((row) => [row.anime_id, row])),
    isLoading: userLoading || query.isLoading,
    error: query.isLoadingError,
  };
}

/** Ids of the episodes the user watched */
export function useWatched() {
  const { data: user } = useUser();
  const { data } = useQuery({
    queryKey: ["watched", user?.id],
    queryFn: () =>
      run(
        supabase
          .from("user_episodes")
          .select("episode_id")
          .eq("user_id", user.id)
          .eq("watched", true)
      ),
    enabled: !!user,
  });
  return new Set(data?.map((row) => row.episode_id));
}

// Shows a change at once, then saves it. If saving fails, the change is undone
// and a message is shown. Changes with the same name are saved one at a time,
// in order, so quick double clicks end on the last choice.
function useOptimisticSave({ name, save, apply, refresh = () => [] }) {
  const { data: user } = useUser();
  const queryClient = useQueryClient();
  const queryKey = [name, user?.id];

  return useMutation({
    mutationKey: queryKey,
    scope: { id: name },
    mutationFn: (change) => save(user.id, change),
    onMutate: async (change) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData(queryKey);
      queryClient.setQueryData(queryKey, (rows = []) => apply(rows, change));
      return { previous };
    },
    onError: (error, _change, context) => {
      console.error(`Error saving ${name}:`, error);
      queryClient.setQueryData(queryKey, context?.previous);
      showToast("That didn't save, so we undid it. Check your connection and try again.");
    },
    onSettled: (_data, _error, change) => {
      // wait for the last pending change, or older data would flash back
      if (queryClient.isMutating({ mutationKey: queryKey }) > 1) return;
      [queryKey, ...refresh(change)].forEach((key) =>
        queryClient.invalidateQueries({ queryKey: key })
      );
    },
  });
}

async function updateViews(animeId) {
  //this counts how many users have this anime in their watch history
  const { count, error } = await supabase
    .from("user-anime")
    .select("*", { count: "exact", head: true })
    .not("history", "is", null)
    .eq("anime_id", animeId);
  if (error) throw error;
  await run(
    supabase.from("anime").update({ views: count }).eq("anime_id", animeId)
  );
}

/** mutate({ anime_id, liked | rating | history }) */
export function useSaveAnime() {
  return useOptimisticSave({
    name: "saved",
    save: async (userId, change) => {
      await run(
        supabase
          .from("user-anime")
          .upsert([{ user_id: userId, ...change }], {
            onConflict: "user_id,anime_id",
          })
      );
      if (change.history)
        // the history is saved at this point, so a failed count undoes nothing
        await updateViews(change.anime_id).catch((error) =>
          console.error("Error updating views:", error)
        );
    },
    apply: (rows, change) => [
      ...rows.filter((row) => row.anime_id !== change.anime_id),
      { ...rows.find((row) => row.anime_id === change.anime_id), ...change },
    ],
    refresh: (change) =>
      change.rating ? [["animes"], ["ratingCount", change.anime_id]] : [],
  });
}

/** mutate({ episode_id, watched }) */
export function useSaveWatched() {
  return useOptimisticSave({
    name: "watched",
    save: (userId, change) =>
      run(
        supabase
          .from("user_episodes")
          .upsert([{ user_id: userId, ...change }], {
            onConflict: "user_id,episode_id",
          })
      ),
    apply: (rows, { episode_id, watched }) => {
      const others = rows.filter((row) => row.episode_id !== episode_id);
      return watched ? [...others, { episode_id }] : others;
    },
  });
}
