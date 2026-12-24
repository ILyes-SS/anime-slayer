import supabase from "../config/SupabaseClient";

export async function getUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error) {
    // a missing session only means the visitor is logged out
    if (error.name !== "AuthSessionMissingError")
      console.error("Error fetching user:", error);
    return null;
  }
  return data.user;
}
