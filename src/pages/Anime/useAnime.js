import { useParams } from "react-router-dom";
import { useAnimes } from "../../utils/queries";

/** The anime named in the URL */
export function useAnime() {
  const { animeName } = useParams();
  const { data, isLoading, isFetching, isLoadingError } = useAnimes();
  const anime = data?.find((anime) => anime.anime_name === animeName);
  return {
    anime,
    // an anime added since the build is not in the first data
    isLoading: isLoading || (!anime && isFetching),
    error: isLoadingError,
  };
}
