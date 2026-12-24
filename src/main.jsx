import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { routes } from "./routes";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import supabase from "./config/SupabaseClient";

const client = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000 } },
});
const router = createBrowserRouter(routes);

// Login, logout and expired sessions all update the user from here
supabase.auth.onAuthStateChange((_event, session) => {
  client.setQueryData(["user"], session?.user ?? null);
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
      <ReactQueryDevtools />
    </QueryClientProvider>
  </StrictMode>
);
