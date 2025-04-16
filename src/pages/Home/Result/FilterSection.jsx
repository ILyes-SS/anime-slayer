import { ArrowDown } from "lucide-react";
import { motion } from "motion/react";
import React, { useState } from "react";

const FilterSection = ({ list, title, isExpandable, setFilters, filters }) => {
  const [expanded, setExpanded] = useState(false);

  const existingFilter = filters.find((obj) => obj.name === title);

  function handleClick(item) {
    if (existingFilter) {
      if (existingFilter.value.includes(item)) {
        setFilters((prev) =>
          prev.map((filter) =>
            filter.name === title
              ? { ...filter, value: filter.value.filter((i) => i !== item) }
              : filter
          )
        );
      } else {
        setFilters((prev) =>
          prev.map((filter) =>
            filter.name === title
              ? { ...filter, value: [...filter.value, item] }
              : filter
          )
        );
      }
    } else {
      setFilters((prev) => [...prev, { name: title, value: [item] }]);
    }
  }

  return (
    <div className=" flex mb-2 flex-col gap-2">
      <div
        className={
          "py-1 px-4 rounded-2xl flex gap-2 self-center " +
          (isExpandable ? "border-1 hover:cursor-pointer" : "")
        }
        onClick={() => setExpanded(!expanded)}
      >
        {isExpandable ? (
          <ArrowDown
            className={
              "rotate-0 transition-transform duration-300 " +
              (expanded ? "!rotate-180" : "")
            }
          />
        ) : null}
        <h1 className="font-bold"> {title} </h1>
      </div>
      {!isExpandable || (isExpandable && expanded) ? (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          transition={{ duration: 0.3 }}
          className="flex overflow-hidden flex-wrap gap-2"
        >
          {" "}
          {list.map((item) => {
            return (
              <div
                className={
                  "hover:cursor-pointer bg-[#3B444D] p-1 rounded-md   " +
                  (filters
                    .find((obj) => obj.name === title)
                    ?.value.includes(item)
                    ? "bg-blue-500 "
                    : "")
                }
                key={item}
                onClick={() => handleClick(item)}
              >
                {" "}
                {item}{" "}
              </div>
            );
          })}{" "}
        </motion.div>
      ) : null}
    </div>
  );
};

export default FilterSection;
