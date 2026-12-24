import { useQuery } from "@tanstack/react-query";
import React from "react";
import { supabaseGetAnimes } from "../../../utils/supabaseGetAnimes";
import AnimeCard from "./AnimeCard";
import { getUser } from "../../../utils/supabaseGetUser";
import { Link } from "react-router-dom";
import Loader from "../../../components/Loader";
import NotFound from "../../../components/NotFound";
import ErrorMessage from "../../../components/ErrorMessage";
import { motion } from "motion/react";

const cleanFilterValues = (value) => {
  return value ? value.split(",") : [];
};

const parentVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
    },
  },
  transition: {
    duration: 1,
  },
};

const AnimeList = ({ searchParams, display, searchText, animes }) => {
  const { data: user, isLoading: userLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
  });

  const needsUser = animes === "favorites" || animes === "history";

  const { data, error, isLoading } = useQuery({
    queryKey: [
      "animes",
      animes,
      needsUser ? user?.id : null,
      {
        order: searchParams.get("order"),
        asc: searchParams.get("asc"),
        status: searchParams.get("Status"),
        type: searchParams.get("Type"),
        studio: searchParams.get("Studio"),
      },
    ],
    queryFn: () =>
      supabaseGetAnimes(
        searchParams.get("order"),
        searchParams.get("asc") === "true",
        animes,
        cleanFilterValues(searchParams.get("Status")),
        cleanFilterValues(searchParams.get("Type")),
        cleanFilterValues(searchParams.get("Studio")),
        user
      ),
    enabled: animes === "all" || (needsUser && !!user),
  });

  const filteredAnimes = data?.filter(
    (anime) =>
      anime.english_name?.toLowerCase().includes(searchText.toLowerCase()) ||
      anime.anime_name?.toLowerCase().includes(searchText.toLowerCase())
  );

  if (animes !== "all" && !needsUser) return <NotFound />;

  if (needsUser && !user && !userLoading) {
    return (
      <div className="flex text-gray-200 gap-5 justify-center items-center flex-col mt-[10dvh]">
        <h1 className="text-2xl text-center ">
          You need to login to have access to this list
        </h1>
        <Link
          className="bg-blue-700 px-4 py-2 text-xl rounded-md"
          to={"/login"}
        >
          Login
        </Link>
      </div>
    );
  }

  if (isLoading || (needsUser && userLoading)) {
    return (
      <div className="flex text-gray-200 gap-5 justify-center items-center flex-col mt-[10dvh]">
        <Loader />
      </div>
    );
  }
  if (error) return <ErrorMessage />;
  if (filteredAnimes?.length == 0) {
    return (
      <div className="flex text-gray-200 gap-7 justify-center items-center flex-col mt-[10dvh]">
        <h1 className="text-2xl">No animes are found</h1>
        <img src="/images/emptyBox.png" className="h-[200px]" alt="" />
        {animes != "all" ? (
          <Link
            className="bg-blue-700 px-4 py-1 text-md rounded-md"
            to={"/animes/all"}
          >
            Discover animes
          </Link>
        ) : null}
      </div>
    );
  }
  return (
    <motion.div
      variants={parentVariants}
      initial="hidden"
      animate="visible"
      className={
        "grid px-2  bg-[#182128] grid-cols-[repeat(auto-fill,minmax(125px,1fr))] gap-2 " +
        (display === "rows" ? "!flex flex-col items-start" : "")
      }
    >
      {filteredAnimes?.map((anime) => {
        return <AnimeCard key={anime.anime_id} display={display} anime={anime} />;
      })}
    </motion.div>
  );
};

export default AnimeList;
