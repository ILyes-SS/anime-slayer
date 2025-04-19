import React, { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import AnimeList from "./AnimeList/AnimeList";
import Result from "./Result/Result";
import Sidebar from "../../components/sidebar/Sidebar";

const Animes = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { selectedAnimes } = useParams();
  const [display, setDisplay] = useState("cols");
  const [searchText, setSearchText] = useState("");

  return (
    <>
      <Result
        searchParams={searchParams}
        setSearchParams={setSearchParams}
        display={display}
        setDisplay={setDisplay}
        searchText={searchText}
        setSearchText={setSearchText}
      />
      <AnimeList
        searchParams={searchParams}
        animes={selectedAnimes}
        display={display}
        searchText={searchText}
      />
      <Sidebar />
    </>
  );
};

export default Animes;
