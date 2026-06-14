# 第 2 天：布局和路由

## 1. 修改 `src/main.jsx`

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/reset.css'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
```

## 2. 新增 `src/router/index.jsx`

```jsx
import { Navigate, useRoutes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'
import Home from '../pages/Home/Home.jsx'
import Search from '../pages/Search/Search.jsx'
import PlaylistDetail from '../pages/PlaylistDetail/PlaylistDetail.jsx'
import Ranking from '../pages/Ranking/Ranking.jsx'
import User from '../pages/User/User.jsx'
import NotFound from '../pages/NotFound/NotFound.jsx'

export function AppRoutes() {
  return useRoutes([
    {
      path: '/',
      element: <MainLayout />,
      children: [
        { index: true, element: <Navigate to="/home" replace /> },
        { path: 'home', element: <Home /> },
        { path: 'search', element: <Search /> },
        { path: 'playlist/:id', element: <PlaylistDetail /> },
        { path: 'ranking', element: <Ranking /> },
        { path: 'user', element: <User /> },
      ],
    },
    { path: '*', element: <NotFound /> },
  ])
}
```

## 3. 修改 `src/App.jsx`

```jsx
import { AppRoutes } from './router/index.jsx'

function App() {
  return <AppRoutes />
}

export default App
```

## 4. 新增 `src/layouts/MainLayout.jsx`

```jsx
import { NavLink, Outlet } from 'react-router-dom'
import { Disc3, Home, ListMusic, Search, UserRound } from 'lucide-react'
import './MainLayout.css'

const navItems = [
  { to: '/home', label: '发现音乐', icon: Home },
  { to: '/search', label: '搜索', icon: Search },
  { to: '/ranking', label: '排行榜', icon: ListMusic },
  { to: '/user', label: '我的音乐', icon: UserRound },
]

function MainLayout() {
  return (
    <div className="main-layout">
      <aside className="sidebar">
        <div className="brand">
          <Disc3 size={26} />
          <span>Cloud Music</span>
        </div>

        <nav className="nav-list">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink key={item.to} to={item.to} className="nav-link">
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <strong>仿网易云音乐</strong>
          <span>React 前端练习项目</span>
        </header>

        <main className="page-shell">
          <Outlet />
        </main>

        <footer className="player-placeholder">播放器区域将在第 9 天实现</footer>
      </section>
    </div>
  )
}

export default MainLayout
```

## 5. 新增 `src/layouts/MainLayout.css`

```css
.main-layout {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  min-height: 100vh;
  background: #f5f6f8;
}

.sidebar {
  padding: 24px 16px;
  background: #17181c;
  color: #ffffff;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 28px;
  font-size: 18px;
  font-weight: 700;
}

.nav-list {
  display: grid;
  gap: 6px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  color: #c9cbd1;
}

.nav-link.active,
.nav-link:hover {
  background: #e54848;
  color: #ffffff;
}

.main-panel {
  display: grid;
  grid-template-rows: 64px minmax(0, 1fr) 78px;
  min-width: 0;
}

.topbar,
.player-placeholder {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 28px;
  background: #ffffff;
  border-bottom: 1px solid #eceef2;
}

.player-placeholder {
  border-top: 1px solid #eceef2;
  border-bottom: 0;
  color: #6b7280;
}

.page-shell {
  min-width: 0;
  padding: 28px;
  overflow: auto;
}
```

## 6. 页面占位文件

每个页面先写成这样，后续每天替换具体内容。

```jsx
function Home() {
  return <h2>发现音乐</h2>
}

export default Home
```

对应文件：

- `src/pages/Home/Home.jsx`
- `src/pages/Search/Search.jsx`
- `src/pages/PlaylistDetail/PlaylistDetail.jsx`
- `src/pages/Ranking/Ranking.jsx`
- `src/pages/User/User.jsx`
- `src/pages/NotFound/NotFound.jsx`

## 7. Git 指令

```bash
git checkout -b feat/layout-router
git add .
git commit -m "feat: add layout and routes"
git push -u origin feat/layout-router
```

高阶知识：`Outlet` 是嵌套路由的出口，公共布局只写一次，子页面会自动渲染在 `Outlet` 所在位置。

