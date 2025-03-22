import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import AnimeList from "./AnimeList/AnimeList";
import Result from "./Result/Result";
import Sidebar from "../../components/sidebar/Sidebar";

const Animes = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { selectedAnimes } = useParams();
  const [display, setDisplay] = useState("cols");
  const [searchText, setSearchText] = useState("");
  const [trending, setTrending] = useState({
    name: "Random",
    col: "anime_id",
    asc: true,
  });

  return (
    <>
      <Result
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        display={display}
        setDisplay={setDisplay}
        searchText={searchText}
        setSearchText={setSearchText}
        trending={trending}
        setTrending={setTrending}
      />
      <AnimeList
        searchParams={searchParams}
        animes={selectedAnimes}
        display={display}
        searchText={searchText}
        trending={trending}
      />
      <Sidebar />
    </>
  );
};

export default Animes;
