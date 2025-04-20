import React, { useEffect, useState } from "react";
import Orderer from "./Orderer";
import { LayoutGrid, List } from "lucide-react";
import Filterer from "./Filterer";
import { order } from "../../../data/constants";

const Result = ({
  searchParams,
  setSearchParams,
  display,
  setDisplay,
  searchText,
  setSearchText,
}) => {
  const [selectedOrder, setSelectedOrder] = useState(null);

  // const selectedOrder = order.find(
  //   (ord) =>
  //     (ord.col === searchParams.get("order") &&
  //       ord.asc === Boolean(searchParams.get("asc"))) ||
  //     null
  // );
  useEffect(() => {
    const currentOrder = order.find(
      (o) =>
        o.col === searchParams.get("order") &&
        o.asc === (searchParams.get("asc") === "true")
    );
    setSelectedOrder(currentOrder);
  }, [searchParams]);

  // const orderName = selectedOrder ? selectedOrder?.name : null;
  return (
    <section className="  text-gray-100">
      <div className="bg-[#262e39] flex items-center gap-2 md:gap-3 md:px-4  xl:gap-4 xl:px-5 py-2 px-3">
        {<p className="text-sm md:text-xl font-bold">{selectedOrder?.name}</p>}
        <div className="ml-[auto] flex items-center border min-[450px]:w-36 w-24 md:w-48 xl:w-58 focus-within:border-blue-800 transition duration-300 pr-3 gap-2 bg-[#262e39] border-gray-400/30 h-[30px] rounded-[5px] overflow-hidden">
          <input
            type="text"
            placeholder="Search "
            className="bg-[#182128] w-full h-full pl-0.5 outline-none placeholder-gray-500 text-sm text-gray-200"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />

          <svg
            className=""
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            width="16"
            height="18"
            viewBox="0 0 30 30"
            fill="#6B7280"
          >
            <path d="M 13 3 C 7.4889971 3 3 7.4889971 3 13 C 3 18.511003 7.4889971 23 13 23 C 15.396508 23 17.597385 22.148986 19.322266 20.736328 L 25.292969 26.707031 A 1.0001 1.0001 0 1 0 26.707031 25.292969 L 20.736328 19.322266 C 22.148986 17.597385 23 15.396508 23 13 C 23 7.4889971 18.511003 3 13 3 z M 13 5 C 17.430123 5 21 8.5698774 21 13 C 21 17.430123 17.430123 21 13 21 C 8.5698774 21 5 17.430123 5 13 C 5 8.5698774 8.5698774 5 13 5 z"></path>
          </svg>
        </div>

        <Orderer
          setSearchParams={setSearchParams}
          searchParams={searchParams}
        />

        {display == "cols" ? (
          <button
            className="hover:cursor-pointer"
            onClick={() => setDisplay("rows")}
          >
            <List color="#6B7280" size={18} />
          </button>
        ) : (
          <button
            className="hover:cursor-pointer"
            onClick={() => setDisplay("cols")}
          >
            <LayoutGrid color="#6B7280" size={18} />
          </button>
        )}
        <Filterer
          setSearchParams={setSearchParams}
          searchParams={searchParams}
        />
      </div>
    </section>
  );
};

export default Result;
