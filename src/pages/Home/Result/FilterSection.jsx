import { ArrowDown } from "lucide-react";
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
    <div>
      <div onClick={() => setExpanded(!expanded)}>
        {isExpandable ? <ArrowDown /> : null}
        <h1> {title} </h1>
      </div>
      {!isExpandable || (isExpandable && expanded) ? (
        <div>
          {" "}
          {list.map((item) => {
            return (
              <div
                className={
                  filters
                    .find((obj) => obj.name === title)
                    ?.value.includes(item)
                    ? "bg-blue-600 "
                    : ""
                }
                key={item}
                onClick={() => handleClick(item)}
              >
                {" "}
                {item}{" "}
              </div>
            );
          })}{" "}
        </div>
      ) : null}
    </div>
  );
};

export default FilterSection;
