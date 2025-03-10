import React from "react";
import { Outlet } from "react-router-dom";

const EpisodesList = () => {
  return (
    <div>
      EpisodesList
      <Outlet />
    </div>
  );
};

export default EpisodesList;
