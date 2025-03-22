import React from "react";
import { trending } from "../../../data/constants";

const Trending = ({ setTrending, currentTrending }) => {
  return (
    <div className="flex gap-3 justify-center py-2">
      {" "}
      {trending.map((trend) => {
        return (
          <button
            key={trend.name}
            className={
              "hover:cursor-pointer rounded-sm px-2 py-1 bg-[#262e39] text-sm " +
              (currentTrending.name == trend.name ? "bg-blue-900" : "")
            }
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
