import { LayoutGrid, List, Search, SlidersHorizontal } from "lucide-react";
import React, { useState } from "react";
import { filters, findOrder, order, selectedValues } from "../../data/constants";

const Toolbar = ({
  title,
  isHistory,
  searchParams,
  setSearchParams,
  display,
  setDisplay,
}) => {
  const count = filters.flatMap(({ name }) =>
    selectedValues(searchParams, name)
  ).length;
  const [open, setOpen] = useState(count > 0);

  // replace, so that the back button leaves the list instead of undoing letters
  function setParams(values) {
    setSearchParams(
      (previous) => {
        const params = new URLSearchParams(previous);
        Object.entries(values).forEach(([name, value]) =>
          value ? params.set(name, value) : params.delete(name)
        );
        return params;
      },
      { replace: true }
    );
  }

  function toggleFilter(name, value) {
    const values = selectedValues(searchParams, name);
    setParams({
      [name]: (values.includes(value)
        ? values.filter((v) => v !== value)
        : [...values, value]
      ).join(","),
    });
  }

  const field =
    "h-11 rounded-lg bg-surface border border-raised hover:border-muted/50 transition-colors";

  return (
    <section aria-label="Search and filters" className="flex flex-col gap-3">
      <div className="grid grid-cols-[auto_1fr_auto] sm:grid-cols-[1fr_auto_auto_auto] xl:flex items-center gap-2">
        <h2 className="font-display text-3xl col-span-full xl:mr-auto">{title}</h2>
        <label className={field + " flex items-center gap-2 px-3 max-sm:col-span-full xl:w-64 focus-within:border-accent-soft"}>
          <Search size={18} className="text-muted shrink-0" aria-hidden />
          <input
            type="search"
            aria-label="Search by name"
            placeholder="Search by name"
            className="w-full min-w-0 bg-transparent outline-none placeholder:text-muted"
            value={searchParams.get("q") ?? ""}
            onChange={(e) => setParams({ q: e.target.value })}
          />
        </label>
        <select
          aria-label="Sort by"
          className={field + " px-3 min-w-0 max-sm:order-1"}
          value={order.indexOf(findOrder(searchParams))}
          onChange={(e) => {
            const selected = order[e.target.value];
            setParams({
              order: selected?.col,
              asc: selected && String(selected.asc),
            });
          }}
        >
          <option value={-1}>{isHistory ? "Last watched" : "Default"}</option>
          {order.map(({ name }, index) => (
            <option key={name} value={index}>
              {name}
            </option>
          ))}
        </select>
        <button
          aria-expanded={open}
          className={field + " px-3 flex items-center gap-2"}
          onClick={() => setOpen(!open)}
        >
          <SlidersHorizontal size={18} aria-hidden />
          Filters{count > 0 ? ` (${count})` : ""}
        </button>
        <button
          aria-label={display === "list" ? "Show as grid" : "Show as list"}
          className={field + " w-11 grid place-items-center max-sm:order-1"}
          onClick={() => setDisplay(display === "list" ? "grid" : "list")}
        >
          {display === "list" ? <LayoutGrid size={18} /> : <List size={18} />}
        </button>
      </div>

      {open ? (
        <div className="flex flex-wrap gap-x-8 gap-y-3 rounded-xl bg-surface p-4">
          {filters.map(({ name, values }) => (
            <fieldset key={name} className="flex flex-wrap gap-2">
              <legend className="text-sm text-muted mb-1.5">{name}</legend>
              {values.map((value) => {
                const selected = selectedValues(searchParams, name).includes(value);
                return (
                  <button
                    key={value}
                    aria-pressed={selected}
                    className={
                      "min-h-9 px-3 rounded-lg text-sm font-medium transition-colors " +
                      (selected
                        ? "bg-accent text-white"
                        : "bg-raised hover:bg-[#34424f]")
                    }
                    onClick={() => toggleFilter(name, value)}
                  >
                    {value}
                  </button>
                );
              })}
            </fieldset>
          ))}
          {count > 0 ? (
            <button
              className="self-end min-h-9 text-sm font-medium text-accent-soft hover:underline"
              onClick={() => setParams({ Status: "", Type: "", Studio: "" })}
            >
              Clear filters
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
};

export default Toolbar;
