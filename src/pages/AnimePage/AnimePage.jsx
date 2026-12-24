import React from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";
import supabase from "../../config/SupabaseClient";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { getUser } from "../../utils/supabaseGetUser";
import Loader from "../../components/Loader";
import NotFound from "../../components/NotFound";
import ErrorMessage from "../../components/ErrorMessage";
import { useGoBack } from "../../utils/useGoBack";

async function getAnime(animeName) {
  const { data, error } = await supabase
    .from("anime")
    .select()
    .eq("anime_name", animeName)
    .maybeSingle();

  if (error) throw error;

  return data;
}

const AnimePage = () => {
  const { animeName } = useParams();
  const {
    data: anime,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["anime", animeName],
    queryFn: () => getAnime(animeName),
  });
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
  });

  const goBack = useGoBack("/animes/all");

  if (isLoading || userLoading) {
    return (
      <div className="flex text-gray-200 gap-5 justify-center items-center flex-col mt-[10dvh]">
        <Loader />
      </div>
    );
  }
  if (error) return <ErrorMessage />;
  if (!anime) return <NotFound what="Anime" />;
  return (
    <div className="relative">
      <header className="bg-[#262E39] pb-0 py-3 ">
        <div className="flex px-2 mb-2 items-center gap-4 text-gray-200">
          <button aria-label="Back" className="cursor-pointer" onClick={goBack}>
            <ArrowLeft />
          </button>
          <h1 className="text-xl"> {anime?.anime_name}</h1>
        </div>
        <nav className="flex text-gray-200">
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "flex-1 text-center pb-2 border-b-2"
                : "flex-1 pb-2 text-center "
            }
            to={"description"}
            replace={true}
          >
            Description
          </NavLink>
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "flex-1 pb-2 text-center border-b-2"
                : "flex-1 pb-2 text-center "
            }
            to={"episodes"}
            replace={true}
          >
            Episodes
          </NavLink>
        </nav>
      </header>
      <main>
        {" "}
        <Outlet context={[anime, user]} />
      </main>
    </div>
  );
};

export default AnimePage;
