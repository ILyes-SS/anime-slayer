export const order = [
  { name: "Recently added", col: "created_at", asc: false },
  { name: "Oldest added", col: "created_at", asc: true },
  { name: "Most viewed", col: "views", asc: false },
  { name: "Highest rated", col: "rating_app", asc: false },
  { name: "Name", col: "anime_name", asc: true },
  { name: "Fewest episodes", col: "episodes_num", asc: true },
  { name: "Most episodes", col: "episodes_num", asc: false },
];

export function findOrder(searchParams) {
  return order.find(
    (o) =>
      o.col === searchParams.get("order") &&
      o.asc === (searchParams.get("asc") === "true")
  );
}

export const filters = [
  { name: "Status", col: "status", values: ["Finished Airing", "Currently Airing"] },
  { name: "Type", col: "type", values: ["TV", "Movie"] },
  {
    name: "Studio",
    col: "studio",
    values: ["A-1 Pictures", "Wit Studio", "Pierrot", "Toei Animation"],
  },
];

export function selectedValues(searchParams, name) {
  return searchParams.get(name)?.split(",").filter(Boolean) ?? [];
}
