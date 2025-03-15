import supabase from "../config/SupabaseClient";

export async function supabaseGetAnimes(
  orderBy,
  asc,
  trending,
  animes,
  status = [],
  type = [],
  studio = []
) {
  const order = orderBy ?? "anime_id"; // if there are no filters
  const ascending = asc ?? true;
  const orderingCol = order === "anime_id" ? trending.col : order;
  const orderingIn = order === "anime_id" ? trending.asc : ascending;
  const orderingObj = { col: orderingCol, asc: orderingIn };

  if (animes === "favorites") {
    const { data, error } = await supabase
      .from("user-anime")
      .select()
      .eq("liked", true)
      .order(orderingObj.col, { ascending: orderingObj.asc });
    if (error) {
      console.error("Error fetching favorite animes:", error);
      return null;
    }
    return data;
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
      .from("anime")
      .select()
      .order(orderingObj.col, { ascending: orderingObj.asc });
    if (error) {
      console.error("Error fetching history animes:", error);
      return null;
    }
    return data;
  }
}
