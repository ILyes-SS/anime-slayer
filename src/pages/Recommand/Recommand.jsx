import React from "react";
import supabase from "../../config/SupabaseClient";
import { useQuery } from "@tanstack/react-query";
import AnimeCard from "../Home/AnimeList/AnimeCard";
import { ArrowBigRight } from "lucide-react";
import Sidebar from "../../components/sidebar/Sidebar";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";

async function getRecommands() {
  const { data, error } = await supabase.from("recommand").select(`
    explanation,
    loved:anime!recommand_loved_id_fkey(anime_name, poster),
    will_love:anime!recommand_will_love_id_fkey(anime_name, poster)
 `);
  if (error) throw new Error("You couldn't fetch the recommendations");

  return data;
}

const Recommand = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["recommands"],
    queryFn: getRecommands,
  });

  if (isLoading) {
    return (
      <div className="flex text-gray-200 gap-5 justify-center items-center flex-col mt-[10dvh]">
        <Loader />
      </div>
    );
  }
  if (error) return <ErrorMessage />;
  return (
    <div>
      {" "}
      <section className="  text-gray-100">
        <div className="bg-[#262e39] md:px-4   xl:px-5 py-3 px-3">
          <h1 className="text-xl font-bold">Recommendations</h1>
        </div>{" "}
        <div className="flex mt-10 flex-col gap-5 px-2 md:px-4 lg:px-6">
          {data?.map((recommand) => {
            return (
              <div
                key={recommand.explanation}
                className="flex p-3 md:p-4 flex-col bg-[#262e39] rounded-lg"
              >
                <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-evenly mb-4">
                  <div className="flex flex-col items-center gap-2">
                    <h1 className="text-lg md:text-xl">if you loved</h1>
                    <AnimeCard anime={recommand.loved} small={true} />
                  </div>
                  <ArrowBigRight
                    className="rotate-90 sm:rotate-0"
                    size={40}
                    fill="white"
                    color="white"
                  />
                  <div className="flex flex-col items-center gap-2">
                    <h1 className="text-lg md:text-xl">you will love</h1>
                    <AnimeCard anime={recommand.will_love} small={true} />
                  </div>
                </div>
                <div className="px-2 md:px-4">
                  <h1 className="text-lg md:text-xl text-center sm:text-left">
                    {" "}
                    {recommand.explanation}{" "}
                  </h1>
                </div>
              </div>
            );
          })}
        </div>
      </section>{" "}
      <Sidebar />
    </div>
  );
};

export default Recommand;
