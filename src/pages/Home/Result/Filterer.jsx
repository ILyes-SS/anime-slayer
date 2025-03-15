import { Filter } from "lucide-react";
import React from "react";
import { useState } from "react";
import FilterSection from "./FilterSection";
import { animeStatus, animeStudios, animeTypes } from "../../../data/constants";

const Filterer = ({ searchParams, setSearchParams }) => {
  const [showModal, setShowModal] = useState(false);
  const [filters, setFilters] = useState([]);

  const filtersObj = filters.reduce((acc, filter) => {
    acc[filter.name] = filter.value.join(",");
    return acc;
  }, {});

  return (
    <>
      <button onClick={() => setShowModal(true)}>
        <Filter size={20} />
      </button>
      {showModal ? (
        <form
          className="absolute p-4 bg-white top-[50%] left-[50%]"
          onSubmit={(e) => {
            e.preventDefault();
            setSearchParams({
              ...Object.fromEntries(searchParams.entries()), // Preserve existing searchParams
              ...filtersObj,
            });
            setShowModal(false);
            return;
          }}
        >
          <FilterSection
            title={"Status"}
            list={animeStatus}
            isExpandable={false}
            filters={filters}
            setFilters={setFilters}
          />
          <FilterSection
            title={"Type"}
            list={animeTypes}
            isExpandable={false}
            filters={filters}
            setFilters={setFilters}
          />
          <FilterSection
            title={"Studio"}
            list={animeStudios}
            isExpandable={true}
            filters={filters}
            setFilters={setFilters}
          />

          <button type="submit" className=" text-blue-600">
            OK
          </button>
        </form>
      ) : null}
    </>
  );
};

export default Filterer;
