import supabase from "../config/SupabaseClient";

function sortAnimes(animes, col, asc) {
  return animes.sort((a, b) => {
    const valueA = a[col];
    const valueB = b[col];
    if (valueA == null || valueB == null)
      return (valueA == null) - (valueB == null); // missing values go last

    const result =
      typeof valueA === "string"
        ? valueA.localeCompare(valueB)
        : valueA - valueB;
    return asc ? result : -result;
  });
}

export async function supabaseGetAnimes(
  orderBy,
  asc,
  animes,
  status = [],
  type = [],
  studio = [],
  user
) {
  const isAll = animes === "all";
  const orderingCol = orderBy ?? "anime_id"; // if no order is selected
  const orderingAsc = orderBy ? asc : true;

  let query = isAll
    ? supabase
        .from("anime")
        .select()
        .order(orderingCol, { ascending: orderingAsc, nullsFirst: false })
    : supabase
        .from("user-anime")
        .select("animes:anime!user-anime_anime_id_fkey(*)")
        .eq("user_id", user.id); //"user_id" exists inside user-anime

  if (animes === "favorites") query = query.eq("liked", true);
  if (animes === "history")
    query = query
      .not("history", "is", null) // exclude rows where history is null
      .order("history", { ascending: false });

  const prefix = isAll ? "" : "anime.";
  if (status.length > 0) query = query.in(prefix + "status", status);
  if (type.length > 0) query = query.in(prefix + "type", type);
  if (studio.length > 0) query = query.in(prefix + "studio", studio);

  const { data, error } = await query;
  if (error) throw error;
  if (isAll) return data;

  const animesArray = data
    .map((item) => item.animes) //because query returned [{animes:{}}]
    .filter((anime) => anime); //animes that don't match the filters are null

  // history stays sorted by last watched unless an order is selected
  if (animes === "history" && !orderBy) return animesArray;
  return sortAnimes(animesArray, orderingCol, orderingAsc);
}
