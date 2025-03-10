import supabase from "../config/SupabaseClient";

export async function supabaseGetAnimes(ascending = false) {
  const { data, error } = await supabase.from("anime").select();
  //.order(orderBy, { ascending: ascending });

  return data;
}
