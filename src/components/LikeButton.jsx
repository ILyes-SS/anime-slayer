import { Heart } from "lucide-react";
import { useRequireUser } from "../utils/useRequireUser";
import { useSaveAnime, useSaved } from "../utils/queries";

const LikeButton = ({ anime, withLabel }) => {
  const { saved, isLoading } = useSaved();
  const save = useSaveAnime();
  const requireUser = useRequireUser();
  const liked = !!saved.get(anime.anime_id)?.liked;

  return (
    <button
      aria-label={`Like ${anime.anime_name}`}
      aria-pressed={liked}
      disabled={isLoading}
      className={
        withLabel
          ? "btn-quiet"
          : "grid place-items-center size-11 rounded-full bg-page/80 hover:bg-page transition-colors"
      }
      onClick={() =>
        requireUser(() =>
          save.mutate({ anime_id: anime.anime_id, liked: !liked })
        )
      }
    >
      <Heart
        key={liked}
        size={20}
        className={liked ? "pop text-like fill-like" : ""}
      />
      {withLabel ? (liked ? "Liked" : "Like") : null}
    </button>
  );
};

export default LikeButton;
