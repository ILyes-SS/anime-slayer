import React, { useState } from "react";
import User from "./User";
import { NavLink } from "react-router-dom";
import { ChevronRight, Globe, Heart, History, Lightbulb } from "lucide-react";

const Sidebar = () => {
  const [shown, setShown] = useState(false);

  return (
    <>
      {shown ? (
        <div
          className="fixed inset-0 bg-black opacity-50 backdrop-blur-sm z-40"
          onClick={() => setShown(false)} // Close modal when clicking outside
        ></div>
      ) : null}
      <div
        className={
          "fixed gap-1 flex duration-500 transition-transform flex-col p-2 top-0 left-0 z-60 bg-[#182128] w-[max(220px,40dvw)] h-[100dvh] -translate-x-[100%] " +
          (shown ? "translate-x-[0px]" : "")
        }
      >
        <button
          className="pl-1 absolute font-bold text-white bg-blue-900 py-1 pr-2 hover:cursor-pointer
           rounded-r-md top-[50%] right-0 translate-x-[100%]  -translate-y-[50%] "
          aria-label={shown ? "Close menu" : "Open menu"}
          onClick={() => setShown((prev) => !prev)}
        >
          {" "}
          <ChevronRight
            className={
              "transition-transform duration-500 " + (shown ? "rotate-180" : "")
            }
          />
        </button>
        <User />
        <NavLink
          onClick={() => setShown(false)}
          to={"/recommand"}
          className={({ isActive }) =>
            "flex gap-2 py-1 font-semibold px-3 rounded-xl text-gray-200  " +
            (isActive ? "bg-blue-500" : "")
          }
        >
          {" "}
          Recommendations <Lightbulb />
        </NavLink>

        <NavLink
          onClick={() => setShown(false)}
          to={"/animes/favorites"}
          className={({ isActive }) =>
            "flex gap-2 py-1 font-semibold px-3 rounded-xl text-gray-200  " +
            (isActive ? "bg-blue-500" : "")
          }
        >
          {" "}
          Favorites <Heart />
        </NavLink>
        <NavLink
          onClick={() => setShown(false)}
          to={"/animes/all"}
          className={({ isActive }) =>
            "flex gap-2 py-1 font-semibold px-3 rounded-xl text-gray-200  " +
            (isActive ? "bg-blue-500" : "")
          }
        >
          {" "}
          All <Globe />
        </NavLink>
        <NavLink
          onClick={() => setShown(false)}
          to={"/animes/history"}
          className={({ isActive }) =>
            "flex gap-2 py-1 font-semibold px-3 rounded-xl text-gray-200  " +
            (isActive ? "bg-blue-500" : "")
          }
        >
          {" "}
          History <History />
        </NavLink>
      </div>
    </>
  );
};

export default Sidebar;
