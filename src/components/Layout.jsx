import { Globe, Heart, History, Lightbulb, LogIn, LogOut } from "lucide-react";
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from "react-router-dom";
import supabase from "../config/SupabaseClient";
import { useUser } from "../utils/queries";
import { showToast, useToast } from "../utils/toast";

const links = [
  { to: "/animes/all", label: "Browse", Icon: Globe },
  { to: "/animes/favorites", label: "Favorites", Icon: Heart },
  { to: "/animes/history", label: "History", Icon: History },
  { to: "/recommand", label: "For you", Icon: Lightbulb },
];

const Logo = () => (
  <Link to="/animes/all" className="font-display text-2xl leading-none">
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
    const { error } = await supabase.auth.signOut();
    if (error) showToast("We couldn't log you out. Try again.");
  }

  if (user === undefined) return null;
  if (!user) {
    const onAuthPage = ["/login", "/signup"].includes(location.pathname);
    return (
      <Link
        to="/login"
        state={onAuthPage ? location.state : { from: location }}
        className="btn-quiet md:w-full"
      >
        <LogIn size={18} /> Log in
      </Link>
    );
  }
  return (
    <div className="flex items-center gap-2 md:flex-col md:items-stretch min-w-0">
      <p className="hidden md:block text-sm text-muted truncate" title={user.email}>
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
    <div className="md:pl-56 pb-20 md:pb-0 min-h-dvh">
      <header className="md:hidden flex items-center justify-between px-4 py-2">
        <Logo />
        <Account />
      </header>

      <div
        className="fixed z-30 bottom-0 inset-x-0 bg-surface pb-[env(safe-area-inset-bottom)]
          md:inset-y-0 md:right-auto md:w-56 md:p-4 md:flex md:flex-col md:gap-8"
      >
        <div className="hidden md:block pt-2 px-2">
          <Logo />
        </div>
        <nav aria-label="Main" className="grid grid-cols-4 md:flex md:flex-col md:gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                "flex flex-col md:flex-row items-center gap-1 md:gap-3 py-2.5 md:px-3 md:rounded-lg text-xs md:text-base font-semibold transition-colors " +
                (isActive
                  ? "text-accent-soft md:bg-raised md:text-ink"
                  : "text-muted hover:text-ink")
              }
            >
              <link.Icon size={20} /> {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden md:block mt-auto">
          <Account />
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 md:px-8 py-4 md:py-8">
        <Outlet />
      </main>

      <div
        role="status"
        className="fixed z-40 bottom-24 md:bottom-6 inset-x-4 flex justify-center pointer-events-none"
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
