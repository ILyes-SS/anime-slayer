import { QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000 } },
});
export default queryClient;

// Data that the build saved in the page. `updatedAt: 0` shows it at once and
// still loads the current data in the background.
export function addSnapshot({ animes, episodes, recommands }, updatedAt) {
  queryClient.setQueryData(["animes"], animes, { updatedAt });
  queryClient.setQueryData(["recommands"], recommands, { updatedAt });
  animes.forEach(({ anime_id }) =>
    queryClient.setQueryData(
      ["episodes", anime_id],
      episodes.filter((episode) => episode.anime_id === anime_id),
      { updatedAt }
    )
  );
}
