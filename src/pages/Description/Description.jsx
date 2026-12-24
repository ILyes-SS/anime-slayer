import { Heart, Star } from "lucide-react";
import React, { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import Trailer from "./Trailer";
import supabase from "../../config/SupabaseClient";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

async function addToFavorites(userId, animeId, isLiked) {
  const { data, error } = await supabase.from("user-anime").upsert(
    [
      {
        user_id: userId,
        anime_id: animeId,
        liked: !isLiked,
      },
    ],
    { onConflict: ["user_id", "anime_id"] } // unique stuff you need to add a sql constraint
  );
  if (error) throw error;
  return data;
}

async function getLiked(userId, animeId) {
  const { data, error } = await supabase
    .from("user-anime")
    .select("liked")
    .eq("user_id", userId)
    .eq("anime_id", animeId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

async function addRating(userId, animeId, rating) {
  const { data, error } = await supabase.from("user-anime").upsert(
    [
      {
        user_id: userId,
        anime_id: animeId,
        rating: rating,
      },
    ],
    { onConflict: ["user_id", "anime_id"] } // unique stuff you need to add a sql constraint
  );
  if (error) throw error;
  return data;
}

async function getRating(userId, animeId) {
  const { data, error } = await supabase
    .from("user-anime")
    .select("rating")
    .eq("user_id", userId)
    .eq("anime_id", animeId)
    .maybeSingle();
  if (error) throw error;
  return data;
}

async function getRatingNum(animeId) {
  const { count, error } = await supabase
    .from("user-anime")
    .select("*", { count: "exact", head: true })
    .not("rating", "is", null)
    .eq("anime_id", animeId);

  if (error) throw error;

  return count;
}

const Description = () => {
  const [anime, user] = useOutletContext();
  const queryClient = useQueryClient();

  const navigate = useNavigate();
  const likedKey = ["liked", user?.email, anime?.anime_id];
  const ratingKey = ["rating", user?.email, anime?.anime_id];

  const { data: isLiked } = useQuery({
    queryKey: likedKey,
    queryFn: () => getLiked(user?.id, anime?.anime_id),
    enabled: !!anime && !!user,
  });
  const like = !!isLiked?.liked;

  // Show like and rating changes immediately, then sync with the database
  const likeMutation = useMutation({
    mutationFn: (like) => {
      return addToFavorites(user?.id, anime?.anime_id, like);
    },
    onMutate: () => {
      queryClient.setQueryData(likedKey, { liked: !like });
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: likedKey }),
  });

  const { data: ratingObj } = useQuery({
    queryKey: ratingKey,
    queryFn: () => getRating(user?.id, anime?.anime_id),
    enabled: !!anime && !!user,
  });

  const ratingMutation = useMutation({
    mutationFn: (newRating) => {
      return addRating(user?.id, anime?.anime_id, newRating);
    },
    onMutate: (newRating) => {
      queryClient.setQueryData(ratingKey, { rating: newRating });
    },
    onSettled: () => {
      // the user's rating, the number of ratings and the average
      queryClient.invalidateQueries({ queryKey: ["rating"] });
      queryClient.invalidateQueries({ queryKey: ["anime"] });
    },
  });

  const { data: ratingsNum } = useQuery({
    queryKey: ["rating", "count", anime?.anime_id],
    enabled: !!anime,
    queryFn: () => getRatingNum(anime?.anime_id),
  });

  const [selectedRating, setSelectedRating] = useState(null);
  const [ratingModal, setRatingModal] = useState(false);
  const ratings = new Array(10).fill(10);

  return (
    <>
      <section
        style={{ backgroundImage: `url(${anime?.poster})` }}
        className="pt-4 jus px-3 bg-no-repeat flex relative -z-2 bg-cover bg-center"
      >
        <div className="absolute inset-0 -z-1 bg-gray-800/80"></div>{" "}
        {/* Semi-transparent overlay */}
        <div className="translate-y-2">
          <img className="rounded-md" src={anime?.poster} alt="" />
        </div>
        <div className="pl-3 self-center">
          <h1 className="text-xl sm:text-3xl text-gray-200">
            {" "}
            {anime?.anime_name}{" "}
          </h1>
          <div className="text-gray-400 text-sm sm:text-xl">
            <p> {anime?.status} </p>
            <p> {anime?.season} </p>
            <p>
              {" "}
              {anime?.audience_age} | {anime?.episodes_num} | {anime?.type}{" "}
            </p>
          </div>
        </div>
      </section>
      <section className="flex items-center justify-around py-3 pt-5">
        <div className="flex flex-col items-center">
          {" "}
          <div>
            <Star size={40} fill="orange" color="orange" />
          </div>
          <p className="text-xl -mt-1 text-gray-200">
            {anime?.rating_app?.toFixed(2) ?? "-"}
            <span className="text-lg text-gray-400">/10</span>
          </p>
          <p className="text-gray-400 -mt-1"> {ratingsNum ?? "0"} </p>
        </div>
        <div className="flex flex-col items-center">
          {" "}
          <div>
            <img className="w-[45px]" src="/images/MAL.png" alt="" />
          </div>
          <p className="text-xl mt-1 text-gray-200">
            {anime?.rating_MAL ?? "-"}
            <span className="text-lg text-gray-400">/10</span>
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div>
            <button
              aria-label="Rate this anime"
              className="hover:cursor-pointer"
              onClick={() => {
                if (!user) return navigate("/login");
                setSelectedRating(ratingObj?.rating ?? null);
                setRatingModal(true);
              }}
            >
              {ratingObj?.rating ? (
                <Star size={40} fill="orange" color="orange" />
              ) : (
                <Star size={40} color="gray" />
              )}
            </button>
            {ratingModal ? (
              <>
                {/* Overlay */}
                <div
                  className="fixed inset-0 bg-black opacity-50 backdrop-blur-sm z-40"
                  onClick={() => setRatingModal(false)} // Close modal when clicking outside
                ></div>

                {/* Modal */}
                <form
                  className="z-50 fixed p-4 bg-[#262E39] top-[50%] max-w-[95dvw]  left-[50%] transform -translate-x-1/2 -translate-y-1/2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    ratingMutation.mutate(selectedRating);
                    setRatingModal(false);
                    return;
                  }}
                >
                  <div className="flex gap-1">
                    {ratings.map((rate, index) => {
                      return (
                        <Star
                          key={index}
                          onClick={() => setSelectedRating(index + 1)}
                          className="cursor-pointer"
                          color={index + 1 <= selectedRating ? "orange" : "gray"}
                          fill={
                            index + 1 <= selectedRating
                              ? "orange"
                              : "transparent"
                          }
                        />
                      );
                    })}
                  </div>
                  <button
                    type="submit"
                    disabled={!selectedRating}
                    className="hover:cursor-pointer mt-2 text-blue-400 disabled:opacity-40"
                  >
                    OK
                  </button>
                </form>
              </>
            ) : null}
          </div>
          <p className="text-gray-200">
            {ratingObj?.rating ? ratingObj?.rating + "/10" : "Add rating"}
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div>
            <button
              aria-label="Like"
              aria-pressed={like}
              className="cursor-pointer"
              onClick={() =>
                user ? likeMutation.mutate(like) : navigate("/login")
              }
            >
              <Heart
                size={40}
                fill={like ? "red" : "transparent"}
                color={like ? "red" : "gray"}
              />
            </button>
          </div>
          <p className="text-gray-200 ">Like</p>
        </div>
      </section>
      <section className="mx-3 rounded-xl flex flex-col gap-5 p-5 bg-[#262E39] text-gray-300 ">
        <p> {anime?.summary} </p>
        <div className="flex flex-wrap gap-2">
          {anime?.genres?.map((genre) => {
            return (
              <p
                key={genre}
                className="bg-[#3B444D] text-gray-100 py-1 text-sm rounded-md px-2"
              >
                {" "}
                {genre}{" "}
              </p>
            );
          })}
        </div>
        <div className="flex justify-around">
          <div className="flex flex-col  gap-2 justify-between">
            <div>
              <h1 className="text-gray-50 font-bold">Source</h1>
              <p> {anime?.source} </p>
            </div>
            <div>
              <h1 className="text-gray-50 font-bold">Episode duration</h1>
              <p> {anime?.episode_duration} </p>
            </div>
          </div>

          <div className="flex flex-col  gap-2 justify-between">
            <div>
              <h1 className="text-gray-50 font-bold">Studio</h1>
              <p> {anime?.studio} </p>
            </div>
            <div>
              <h1 className="text-gray-50 font-bold">English title</h1>
              <p> {anime?.english_name} </p>
            </div>
          </div>
        </div>
      </section>
      {anime?.trailer ? <Trailer src={anime?.trailer} /> : null}
    </>
  );
};

export default Description;
