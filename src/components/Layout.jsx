import { Globe, Heart, History, Lightbulb, LogIn, LogOut } from "lucide-react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import { getAuth } from "../config/SupabaseClient";
import { useUser } from "../utils/queries";
import { showToast, useToast } from "../utils/toast";

const links = [
  { to: "/animes/all", label: "Browse", Icon: Globe },
  { to: "/animes/favorites", label: "Favorites", Icon: Heart },
  { to: "/animes/history", label: "History", Icon: History },
  { to: "/recommand", label: "For you", Icon: Lightbulb },
];

const Logo = () => (
  <Link to="/animes/all" className="font-display text-2xl leading-none inline-block py-2">
    Anime{" "}
    <span className="slash bg-accent pl-1.5 pr-4 pt-1 inline-block text-white">
      Slayer
    </span>
  </Link>
);

const Account = () => {
  const { data: user } = useUser();
  const location = useLocation();

  async function handleLogout() {
    const { error } = await (await getAuth()).signOut();
    if (error) showToast("We couldn't log you out. Try again.");
  }

  if (user === undefined) return null;
  if (!user) {
    const onAuthPage = ["/login", "/signup"].includes(location.pathname);
    return (
      <Link
        to="/login"
        state={onAuthPage ? location.state : { from: location }}
        className="btn-quiet lg:w-full visitor-only"
      >
        <LogIn size={18} /> Log in
      </Link>
    );
  }
  return (
    <div className="flex items-center gap-2 lg:flex-col lg:items-stretch min-w-0">
      <p className="hidden lg:block text-sm text-muted truncate" title={user.email}>
        {user.email}
      </p>
      <button className="btn-quiet" onClick={handleLogout}>
        <LogOut size={18} /> Log out
      </button>
    </div>
  );
};

const Layout = () => {
  const message = useToast((state) => state.message);

  return (
    <div className="lg:pl-56 pb-20 lg:pb-0 min-h-dvh">
      <header className="lg:hidden flex items-center justify-between px-4 sm:px-8 py-2">
        <Logo />
        <Account />
      </header>

      <div
        className="fixed z-30 bottom-0 inset-x-0 bg-surface pb-[env(safe-area-inset-bottom)]
          lg:inset-y-0 lg:right-auto lg:w-56 lg:p-4 lg:flex lg:flex-col lg:gap-8"
      >
        <div className="hidden lg:block pt-2 px-2">
          <Logo />
        </div>
        <nav aria-label="Main" className="grid grid-cols-4 lg:flex lg:flex-col lg:gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                "flex flex-col lg:flex-row items-center gap-1 lg:gap-3 py-2.5 lg:px-3 lg:rounded-lg text-xs lg:text-base font-semibold transition-colors " +
                (isActive
                  ? "text-accent-soft lg:bg-raised lg:text-ink"
                  : "text-muted hover:text-ink")
              }
            >
              <link.Icon size={20} /> {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden lg:block mt-auto">
          <Account />
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 sm:px-8 py-4 lg:py-8">
        <Outlet />
      </main>

      <div
        role="status"
        className="fixed z-40 bottom-24 lg:bottom-6 inset-x-4 flex justify-center pointer-events-none"
      >
        {message ? (
          <p className="rounded-lg bg-ink text-page font-medium px-4 py-3 shadow-xl max-w-md">
            {message}
          </p>
        ) : null}
      </div>
      <ScrollRestoration />
    </div>
  );
};

export default Layout;
