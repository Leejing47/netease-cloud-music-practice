import { Navigate, useRoutes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx"
import { lazy, Suspense } from "react"

const Home = lazy(() => import('../pages/Home/Home.jsx'))
const Search = lazy(() => import('../pages/Search/Search.jsx'))
const PlaylistDetail = lazy(() => import('../pages/PlaylistDetail/PlaylistDetail.jsx'))
const Ranking = lazy(() => import('../pages/Ranking/Ranking.jsx'))
const User = lazy(() => import('../pages/User/User.jsx'))
const NotFound = lazy(() => import('../pages/NotFound/NotFound.jsx'))

function LazyPage({ children }) {
  return <Suspense fallback={<div className="state-view">页面加载中...</div>}></Suspense>
}

export function AppRoutes() {
  return useRoutes([
    {
      path: '/',
      element: <MainLayout />,
      children: [
        { index: true, element: <Navigate to="home" replace /> },
        { path: 'home', element: <LazyPage><Home /></LazyPage> },
        { path: 'search', element: <LazyPage><Search /></LazyPage> },
        { path: 'playlist/:id', element: <LazyPage><PlaylistDetail /></LazyPage> },
        { path: 'ranking', element: <LazyPage><Ranking /></LazyPage> },
        { path: 'user', element: <LazyPage><User /></LazyPage> },
      ],
    },
    { path: '*', element: <LazyPage><NotFound /></LazyPage> },
  ])
}