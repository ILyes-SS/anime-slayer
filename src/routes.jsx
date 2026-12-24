import { Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import NotFound from "./components/NotFound";
import Home from "./pages/Home/Home";
import AnimePage from "./pages/Anime/AnimePage";
import DescriptionRedirect from "./pages/Anime/DescriptionRedirect";
import Description from "./pages/Anime/Description";
import Episodes from "./pages/Anime/Episodes";
import Episode from "./pages/Anime/Episode";
import Recommand from "./pages/Recommand/Recommand";
import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";

export const routes = [
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Navigate to="/animes/all" replace /> },
      {
        path: "/animes/:list", //all, favorites, history
        element: <Home />,
      },
      {
        path: "/animePage/:animeName",
        element: <AnimePage />,
        children: [
          { index: true, element: <DescriptionRedirect /> },
          { path: "description", element: <Description /> },
          { path: "episodes", element: <Episodes /> },
        ],
      },
      {
        path: "/animePage/:animeName/episodes/:episodeNum",
        element: <Episode />,
      },
      { path: "/recommand", element: <Recommand /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <SignUp /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
