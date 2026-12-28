import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import queryClient, { addSnapshot } from "./config/queryClient";
import { getAuth, mayBeLoggedIn } from "./config/SupabaseClient";
import { routes } from "./routes";

const root = document.getElementById("root");
const snapshot = document.getElementById("snapshot");
if (snapshot) addSnapshot(JSON.parse(snapshot.textContent), 0);

const isVisitor = !mayBeLoggedIn();
if (isVisitor) queryClient.setQueryData(["user"], null);
else getAuth();

// logging in from another tab
window.addEventListener("storage", () => {
  if (mayBeLoggedIn()) getAuth();
});

const { pathname, search, hash } = window.location;
if (pathname === "/")
  window.history.replaceState(null, "", "/animes/all" + search + hash);

// The build made the page as a visitor first sees it. In any other case,
// React draws the page itself.
const isReady =
  isVisitor &&
  !search &&
  root.dataset.path === window.location.pathname &&
  localStorage.getItem("display") !== "list";

const app = <App router={createBrowserRouter(routes)} />;
if (isReady) hydrateRoot(root, app);
else createRoot(root).render(app);
