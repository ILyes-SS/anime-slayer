import supabase from "../config/SupabaseClient";

export async function supabaseGetAnimes(orderBy, asc, trending) {
  const order = orderBy ?? "anime_id"; // if there is no filters
  const ascending = asc ?? true;

  if (order == "anime_id") {
    const { data, error } = await supabase
      .from("anime")
      .select()
      .order(trending.col, { ascending: trending.asc });
    return data;
  } else {
    const { data, error } = await supabase
      .from("anime")
      .select()
      .order(order, { ascending: ascending });
    return data;
  }
}
