import supabase from "../config/SupabaseClient";

export async function supabaseGetAnimes(orderBy, asc) {
  const order = orderBy ?? "anime_id"; // if there is no filters
  const ascending = asc ?? true;

  const { data, error } = await supabase
    .from("anime")
    .select()
    .order(order, { ascending: ascending });
  //.order(orderBy, { ascending: ascending });

  return data;
}
