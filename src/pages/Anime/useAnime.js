import { useParams } from "react-router-dom";
import { useAnimes } from "../../utils/queries";

/** The anime named in the URL */
export function useAnime() {
  const { animeName } = useParams();
  const { data, isLoading, isLoadingError } = useAnimes();
  return {
    anime: data?.find((anime) => anime.anime_name === animeName),
    isLoading,
    error: isLoadingError,
  };
}
