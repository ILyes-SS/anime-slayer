import { useQueryClient } from "@tanstack/react-query";
import { Star } from "lucide-react";
import React, { useState } from "react";
import { useSaveAnime, useSaved } from "../../utils/queries";
import { useRequireUser } from "../../utils/useRequireUser";

const YourRating = ({ anime, ratingCount }) => {
  const { saved, isLoading } = useSaved();
  const save = useSaveAnime();
  const requireUser = useRequireUser();
  const queryClient = useQueryClient();
  const [hovered, setHovered] = useState(null);

  const rating = saved.get(anime.anime_id)?.rating ?? null;
  const shown = hovered ?? rating ?? 0;

  function showAverage(average, count) {
    queryClient.setQueryData(["ratingCount", anime.anime_id], count);
    queryClient.setQueryData(["animes"], (animes) =>
      animes.map((item) =>
        item.anime_id === anime.anime_id ? { ...item, rating_app: average } : item
      )
    );
  }

  function rate(value) {
    if (value === rating) return;
    save.mutate(
      { anime_id: anime.anime_id, rating: value },
      { onError: () => showAverage(anime.rating_app, ratingCount) }
    );

    // Show the new average at once too. The real one is loaded after saving.
    if (ratingCount === undefined) return;
    const total = (anime.rating_app ?? 0) * ratingCount - (rating ?? 0) + value;
    const count = ratingCount + (rating ? 0 : 1);
    showAverage(total / count, count);
  }

  return (
    <div>
      <p className="text-sm text-ink/75">
        {rating ? `Your rating: ${rating}/10` : "Rate it"}
      </p>
      <div className="flex -mx-1" onMouseLeave={() => setHovered(null)}>
        {Array.from({ length: 10 }, (_, i) => i + 1).map((value) => (
          <button
            key={value}
            aria-label={`Rate ${value} out of 10`}
            aria-pressed={value === rating}
            disabled={isLoading}
            className="px-1 py-2.5 max-sm:px-0 max-sm:flex-1"
            onMouseEnter={() => setHovered(value)}
            onClick={() => requireUser(() => rate(value))}
          >
            <Star
              size={22}
              className={
                "mx-auto " + (value <= shown ? "text-star fill-star" : "text-ink/60")
              }
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default YourRating;
