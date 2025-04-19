export const order = [
  { name: "date of addition (oldest)", col: "created_at", asc: true },
  { name: "date of addition (newest)", col: "created_at", asc: false },
  { name: "episodes (asc)", col: "episodes_num", asc: true },
  { name: "episodes (desc)", col: "episodes_num", asc: false },
  { name: "name", col: "anime_name", asc: true },
  { name: "most viewed", col: "views", asc: false },
  { name: "highest rating", col: "rating_app", asc: false },
];
export const trending = [
  { name: "Random", col: "anime_id", asc: true },
  { name: "Highest rating", col: "rating_MAL", asc: false },
  { name: "Most viewed", col: "views", asc: false },
];
export const animeStatus = ["Finished Airing", "Currently Airing"];
export const animeTypes = ["TV", "Movie"];
export const animeStudios = [
  "A-1 Pictures",
  "Wit Studio",
  "Pierrot",
  "Toei Animation",
];
