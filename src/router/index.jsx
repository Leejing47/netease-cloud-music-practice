import { Navigate, useRoutes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx"
import Home from "../pages/Home/Home.jsx"
import Search from "../pages/Search/Search.jsx"
import PlaylistDetail from "../pages/PlaylistDetail/PlaylistDetail.jsx"
import Ranking from "../pages/Ranking/Ranking.jsx"
import User from "../pages/User/User.jsx"
import NotFound from "../pages/NotFound/NotFound.jsx"

export function AppRoutes() {
  return useRoutes([
    {
      path: '/',
      element: <MainLayout />,
      children: [
        { index: true, element: <Navigate to="home" replace /> },
        { path: 'home', element: <Home /> },
        { path: 'search', element: <Search /> },
        { path: 'playlist/:id', element: <PlayListDetail /> },
        { path: 'ranking', element: <Ranking /> },
        { path: 'user', element: <User /> },
      ],
    },
    { path: '*', element: <NotFound /> },
  ])
}