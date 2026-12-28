import { PostgrestClient } from "@supabase/postgrest-js";
import queryClient from "./queryClient";

// These are the parts of supabase-js that the app uses. The login code is large,
// so it only loads for people who are logged in or on their way to be.
const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
// the name supabase-js uses, so that nobody is logged out
const storageKey = `sb-${new URL(url).hostname.split(".")[0]}-auth-token`;

/** True when a session is saved, or when a link from an email brings one */
export const mayBeLoggedIn = () =>
  localStorage.getItem(storageKey) !== null ||
  /access_token=|error_description=/.test(window.location.hash);

let auth;
export function getAuth() {
  auth ??= import("@supabase/auth-js").then(({ AuthClient }) => {
    const client = new AuthClient({
      url: `${url}/auth/v1`,
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      storageKey,
      flowType: "implicit",
    });
    // Login, logout and expired sessions all update the user from here
    client.onAuthStateChange((_event, session) => {
      queryClient.setQueryData(["user"], session?.user ?? null);
      document.documentElement.classList.remove("has-session");
    });
    return client;
  });
  auth.catch(() => (auth = undefined)); // try again next time
  return auth;
}

async function getToken() {
  if (!auth && !mayBeLoggedIn()) return null;
  const { data } = await (await getAuth()).getSession();
  return data.session?.access_token;
}

const supabase = new PostgrestClient(`${url}/rest/v1`, {
  headers: { apikey: key },
  fetch: async (input, init) => {
    const headers = new Headers(init.headers);
    const token = import.meta.env.SSR ? null : await getToken();
    // new keys (sb_...) are not tokens and only go in the apikey header
    if (token || !key.startsWith("sb_"))
      headers.set("Authorization", `Bearer ${token ?? key}`);
    return fetch(input, { ...init, headers });
  },
});
export default supabase;
