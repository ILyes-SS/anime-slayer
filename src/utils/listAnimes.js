import { filters, findOrder, selectedValues } from "../data/constants";

function compare(a, b, { col, asc }) {
  const valueA = a[col];
  const valueB = b[col];
  if (valueA == null || valueB == null)
    return (valueA == null) - (valueB == null); // missing values go last
  const result =
    typeof valueA === "string" ? valueA.localeCompare(valueB) : valueA - valueB;
  return asc ? result : -result;
}

// `saved` maps an anime id to the user's row: { liked, rating, history }
export function listAnimes(animes, saved, list, searchParams) {
  const text = (searchParams.get("q") ?? "").trim().toLowerCase();

  const result = animes.filter((anime) => {
    const row = saved.get(anime.anime_id);
    if (list === "favorites" && !row?.liked) return false;
    if (list === "history" && !row?.history) return false;
    if (
      text &&
      !anime.anime_name?.toLowerCase().includes(text) &&
      !anime.english_name?.toLowerCase().includes(text)
    )
      return false;
    return filters.every(({ name, col }) => {
      const values = selectedValues(searchParams, name);
      return values.length === 0 || values.includes(anime[col]);
    });
  });

  const order = findOrder(searchParams);
  if (order) return result.sort((a, b) => compare(a, b, order));
  if (list === "history")
    return result.sort(
      (a, b) =>
        new Date(saved.get(b.anime_id).history) -
        new Date(saved.get(a.anime_id).history)
    );
  return result;
}
