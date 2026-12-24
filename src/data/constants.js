export const order = [
  { name: "date of addition (oldest)", col: "created_at", asc: true },
  { name: "date of addition (newest)", col: "created_at", asc: false },
  { name: "episodes (asc)", col: "episodes_num", asc: true },
  { name: "episodes (desc)", col: "episodes_num", asc: false },
  { name: "name", col: "anime_name", asc: true },
  { name: "most viewed", col: "views", asc: false },
  { name: "highest rating", col: "rating_app", asc: false },
];

export function findOrder(searchParams) {
  return order.find(
    (o) =>
      o.col === searchParams.get("order") &&
      o.asc === (searchParams.get("asc") === "true")
  );
}

export const animeStatus = ["Finished Airing", "Currently Airing"];
export const animeTypes = ["TV", "Movie"];
export const animeStudios = [
  "A-1 Pictures",
  "Wit Studio",
  "Pierrot",
  "Toei Animation",
];
