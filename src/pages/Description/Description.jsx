import { Heart, Star } from "lucide-react";
import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";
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
  if (error) {
    console.log(error.message);
    return;
  }
  return data;
}

async function getLiked(userId, animeId) {
  const { data, error } = await supabase
    .from("user-anime")
    .select("liked")
    .eq("user_id", userId)
    .eq("anime_id", animeId)
    .single();
  if (error) {
    console.log(error.message);
    return;
  }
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
  if (error) {
    console.log(error.message);
    return;
  }
  return data;
}

async function getRating(userId, animeId) {
  const { data, error } = await supabase
    .from("user-anime")
    .select("rating")
    .eq("user_id", userId)
    .eq("anime_id", animeId)
    .single();
  if (error) {
    console.log(error.message);
    return;
  }
  return data;
}

async function getRatingNum(animeId) {
  const { count, error } = await supabase
    .from("user-anime")
    .select("*", { count: "exact", head: true })
    .not("rating", "is", null)
    .eq("anime_id", animeId);

  if (error) {
    console.log(error.message);
    return;
  }

  return count;
}

async function getRatingAvg(animeId) {
  const { data, error } = await supabase
    .from("user-anime")
    .select("rating")
    .not("rating", "is", null)
    .eq("anime_id", animeId);

  if (error) {
    console.error("Error fetching average rating:", error.message);
    return null;
  }

  // Calculate manually
  if (data && data.length > 0) {
    const sum = data.reduce((acc, curr) => acc + curr.rating, 0);
    const average = sum / data.length;
    return Number(average.toFixed(1)); // Returns one decimal place
  }

  return 0;
}
const Description = () => {
  const [anime, user] = useOutletContext();
  const queryClient = useQueryClient();

  const { data: isLiked } = useQuery({
    queryKey: ["liked", user?.email, anime?.anime_id],
    queryFn: () => getLiked(user?.id, anime?.anime_id),
    enabled: !!anime && !!user,
    onSuccess: (data) => setLike(data?.liked),
  });
  const [like, setLike] = useState(isLiked?.liked);

  const likeMutation = useMutation({
    mutationFn: (like) => addToFavorites(user?.id, anime?.anime_id, like),
    onSuccess: () => {
      queryClient.invalidateQueries(["liked", user?.email, anime?.anime_id]);
    },
  });

  const { data: ratingObj } = useQuery({
    queryKey: ["rating", user?.email, anime?.anime_id],
    queryFn: () => getRating(user?.id, anime?.anime_id),
    enabled: !!anime && !!user,
    onSuccess: (data) => setRating(data?.rating),
  });

  const [rating, setRating] = useState(ratingObj?.rating);

  const ratingMutation = useMutation({
    mutationFn: (newRating) => addRating(user?.id, anime?.anime_id, newRating),
    onSuccess: () => {
      queryClient.invalidateQueries(["rating", user?.email, anime?.anime_id]);
    },
  });

  const { data: ratingsNum } = useQuery({
    queryKey: ["rating", "count", anime?.anime_id],
    enabled: !!anime,
    queryFn: () => getRatingNum(anime?.anime_id),
  });

  const { data: ratingsAvg } = useQuery({
    queryKey: ["rating", "average", anime?.anime_id],
    enabled: !!anime,
    queryFn: () => getRatingAvg(anime?.anime_id),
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
      <section className="flex justify-around py-3 pt-5">
        <div className="flex flex-col items-center">
          {" "}
          <div>
            <Star size={40} fill="orange" color="orange" />
          </div>
          <p className="text-xl -mt-1 text-gray-200">
            {ratingsAvg}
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
            {anime?.rating_MAL}
            <span className="text-lg text-gray-400">/10</span>
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div>
            <button
              className="hover:cursor-pointer"
              onClick={() => setRatingModal(true)}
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
                  className="z-50 fixed p-4 bg-[#262E39] top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setRating(selectedRating);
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
                          color={index + 1 <= selectedRating ? "orange" : ""}
                          fill={index + 1 <= selectedRating ? "orange" : ""}
                        />
                      );
                    })}
                  </div>
                  <button
                    type="submit"
                    className="hover:cursor-pointer mt-2 text-blue-400"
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
            <Heart
              onClick={() => likeMutation.mutate(isLiked?.liked)}
              className="cursor-pointer "
              size={40}
              fill={isLiked?.liked ? "red" : "transparent"}
              color={isLiked?.liked ? "red" : "gray"}
            />
          </div>
          <p className="text-gray-200 ">Like</p>
        </div>
      </section>
      <section className="mx-3 rounded-xl flex flex-col gap-5 p-5 bg-[#262E39] text-gray-300 ">
        <p> {anime?.summary} </p>
        <div className="flex gap-2">
          {anime?.genres.map((genre) => {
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
