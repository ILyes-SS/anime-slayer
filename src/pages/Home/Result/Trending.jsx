import React from "react";
import { trending } from "../../../data/constants";

const Trending = ({ setTrending, currentTrending }) => {
  return (
    <div>
      {" "}
      {trending.map((trend) => {
        return (
          <button
            key={trend.name}
            className={currentTrending.name == trend.name ? "bg-blue-600" : ""}
            onClick={() => setTrending(trend)}
          >
            {" "}
            {trend.name}{" "}
          </button>
        );
      })}{" "}
    </div>
  );
};

export default Trending;
