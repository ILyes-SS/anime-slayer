import { Navigate } from "react-router-dom";
import Login from "./pages/Login/Login";
import SignUp from "./pages/Signup/SignUp";
import Animes from "./pages/Home/Animes";
import Recommand from "./pages/Recommand/Recommand";
import AnimePage from "./pages/AnimePage/AnimePage";
import Description from "./pages/Description/Description";
import EpisodesList from "./pages/EpisodesList/EpisodesList";
import Episode from "./pages/EpisodesList/Episode";
import NotFound from "./components/NotFound";

export const routes = [
  {
    path: "/",
    element: <Navigate to="/animes/all" replace />,
  },
  {
    path: "/animes/:selectedAnimes", //all, favorites, history
    element: <Animes />,
  },
  {
    path: "/animePage/:animeName",
    element: <AnimePage />,
    children: [
      {
        index: true,
        element: <Navigate to="description" replace />,
      },
      {
        path: "description",
        element: <Description />,
      },
      {
        path: "episodes",
        element: <EpisodesList />,
        children: [
          {
            path: ":episodeNumString",
            element: <Episode />,
          },
        ],
      },
    ],
  },
  {
    path: "/recommand",
    element: <Recommand />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];
