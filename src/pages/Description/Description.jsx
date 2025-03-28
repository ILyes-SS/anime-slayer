import { Heart, Star } from "lucide-react";
import React from "react";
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

const Description = () => {
  const [anime, user] = useOutletContext();
  const queryClient = useQueryClient();
  const { data: isLiked } = useQuery({
    queryKey: ["liked", user?.email, anime?.anime_id],
    queryFn: () => getLiked(user?.id, anime?.anime_id),
    enabled: !!anime && !!user,
  });
  const likeMutation = useMutation({
    mutationFn: () => addToFavorites(user?.id, anime?.anime_id, isLiked?.liked),
    onSuccess: () => {
      queryClient.invalidateQueries(["liked", user?.email, anime?.anime_id]);
    },
  });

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
            {anime?.rating_app}
            <span className="text-lg text-gray-400">/10</span>
          </p>
          <p className="text-gray-400 -mt-1"> {anime?.rating_users} </p>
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
            <Star size={40} color="gray" />
          </div>
          <p className="text-gray-200">Add rating</p>
        </div>
        <div className="flex flex-col items-center">
          <div>
            <Heart
              onClick={() => likeMutation.mutate()}
              className="cursor-pointer "
              size={40}
              fill={isLiked?.liked ? "red" : "transparent"}
              color="gray"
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
              <p className="bg-[#3B444D] text-gray-100 py-1 text-sm rounded-md px-2">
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
      <Trailer src={anime?.trailer} />
    </>
  );
};

export default Description;
