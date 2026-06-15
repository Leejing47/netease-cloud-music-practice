import { NavLink, Outlet } from "react-router-dom"
import { Disc3, Home, ListMusic, Search, UserRound } from 'lucide-react'
import './MainLayout.css'
import PlayerBar from "../components/player/PlayerBar"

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
          {navItems.map(item => {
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

        <footer className="player-placeholder">
          <PlayerBar />
        </footer>
      </section>
    </div>
  )
}

export default MainLayout