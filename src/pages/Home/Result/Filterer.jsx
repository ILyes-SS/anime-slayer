import { Filter } from "lucide-react";
import React, { useState } from "react";
import FilterSection from "./FilterSection";
import { animeStatus, animeStudios, animeTypes } from "../../../data/constants";
import { AnimatePresence, motion } from "motion/react";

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
        <Filter className="hover:cursor-pointer" size={18} color="#6B7280" />
      </button>
      <AnimatePresence>
        {showModal ? (
          <>
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-black opacity-50 backdrop-blur-sm z-40"
              onClick={() => setShowModal(false)} // Close modal when clicking outside
            ></div>

            {/* Modal */}
            <motion.form
              initial={{ x: "80dvw" }}
              animate={{ x: 0 }}
              exit={{ x: "80dvw" }}
              transition={{ type: "spring", duration: 0.5 }}
              className="max-w-[600px] min-w-[200px] fixed p-4 bg-[#262E39] 
            top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 z-50"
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

              <button
                type="submit"
                className="hover:cursor-pointer text-blue-500"
              >
                OK
              </button>
            </motion.form>
          </>
        ) : null}
      </AnimatePresence>
    </>
  );
};

export default Filterer;
