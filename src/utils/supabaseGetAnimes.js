import supabase from "../config/SupabaseClient";

export async function supabaseGetAnimes(
  orderBy,
  asc,
  trending,
  animes,
  status = [],
  type = [],
  studio = [],
  user
) {
  const order = orderBy ?? "anime_id"; // if there are no filters
  const ascending = asc ?? true;
  const orderingCol = order === "anime_id" ? trending.col : order;
  const orderingIn = order === "anime_id" ? trending.asc : ascending;
  const orderingObj = { col: orderingCol, asc: orderingIn };

  if (animes === "favorites") {
    let query = supabase
      .from("user-anime")
      .select(
        `
     animes:anime!user-anime_anime_id_fkey(*)
    `
      )
      .eq("liked", true)
      .eq("user_id", user.id); //"user_id" exists inside user-anime
    //   .order("anime." + orderingObj.col, { ascending: orderingObj.asc });

    if (status.length > 0) {
      query = query.in("anime.status", status);
    }
    if (type.length > 0) {
      query = query.in("anime.type", type);
    }
    if (studio.length > 0) {
      query = query.in("anime.studio", studio);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching favorite animes:", error);
      return null;
    }
    const animesArray = data
      .map((item) => item.animes) //because query returned [{animes:{}}]
      .filter((anime) => anime); //no falsy values

    const sortedAnimes = animesArray.sort((a, b) => {
      const valueA = a[orderingObj.col];
      const valueB = b[orderingObj.col];

      if (typeof valueA === "string" && typeof valueB === "string") {
        return orderingObj.asc
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      }

      if (typeof valueA === "number" && typeof valueB === "number") {
        return orderingObj.asc ? valueA - valueB : valueB - valueA;
      }

      return 0;
    });

    return sortedAnimes;
  }

  if (animes === "all") {
    let query = supabase
      .from("anime")
      .select()
      .order(orderingObj.col, { ascending: orderingObj.asc });

    if (status.length > 0) {
      query = query.in("status", status);
    }
    if (type.length > 0) {
      query = query.in("type", type);
    }
    if (studio.length > 0) {
      query = query.in("studio", studio);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Error fetching all animes:", error);
      return null;
    }
    return data;
  }

  if (animes === "history") {
    const { data, error } = await supabase
      .from("user-anime")
      .select("animes:anime!user-anime_anime_id_fkey(*)")
      .eq("user_id", user.id)
      .not("history", "is", null) // exclude rows where history is null
      .order("history", { ascending: false });

    console.log(" result of history fetching  ", data);

    const animesArray = data
      .map((item) => item.animes) //because query returned [{animes:{}}]
      .filter((anime) => anime); //no falsy values

    if (error) {
      console.error("Error fetching history animes:", error);
      return null;
    }
    return animesArray;
  }
}
