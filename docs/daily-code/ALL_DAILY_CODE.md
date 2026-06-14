

---

# 第 1 天：项目入口和基础页面

## 1. 新增 `index.html`

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>仿网易云音乐</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

## 2. 新增 `src/main.jsx`

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/reset.css'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

## 3. 新增 `src/App.jsx`

```jsx
function App() {
  return (
    <main className="app">
      <h1>仿网易云音乐</h1>
      <p>第 1 天：项目已经启动，接下来开始搭建布局和路由。</p>
    </main>
  )
}

export default App
```

## 4. 新增 `src/styles/reset.css`

```css
* {
  box-sizing: border-box;
}

html,
body,
#root {
  width: 100%;
  min-height: 100%;
}

body {
  margin: 0;
  font-family:
    -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft YaHei', sans-serif;
  background: #f7f8fa;
  color: #1f2329;
}

button,
input {
  font: inherit;
}

button {
  cursor: pointer;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  display: block;
  max-width: 100%;
}
```

## 5. 新增 `src/styles/global.css`

```css
.app {
  min-height: 100vh;
  padding: 48px;
}
```

## 6. Git 指令

```bash
git checkout -b chore/init-app
npm install
npm run dev
git add .
git commit -m "chore: init app entry"
git push -u origin chore/init-app
```

高阶知识：`React.StrictMode` 会在开发环境帮你发现副作用写法问题，例如某些 `useEffect` 清理不完整。



---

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



---

# 第 3 天：基础样式系统

## 1. 新增 `src/styles/variables.css`

```css
:root {
  --color-primary: #e54848;
  --color-primary-dark: #c93b3b;
  --color-bg: #f5f6f8;
  --color-surface: #ffffff;
  --color-text: #1f2329;
  --color-muted: #6b7280;
  --color-border: #e5e7eb;

  --radius-sm: 6px;
  --radius-md: 8px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-7: 32px;

  --shadow-card: 0 8px 24px rgb(31 35 41 / 8%);
}
```

## 2. 修改 `src/main.jsx`

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/variables.css'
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

## 3. 替换 `src/styles/global.css`

```css
body {
  background: var(--color-bg);
  color: var(--color-text);
}

.page-title {
  margin: 0 0 var(--space-5);
  font-size: 26px;
}

.section-title {
  margin: 0 0 var(--space-4);
  font-size: 20px;
}

.grid-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: var(--space-5);
}

.surface {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
}

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 14px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--color-primary);
  color: #ffffff;
}

.button:hover {
  background: var(--color-primary-dark);
}

.muted {
  color: var(--color-muted);
}
```

## 4. 新增通用组件 `src/components/common/CoverCard.jsx`

```jsx
import { Play } from 'lucide-react'
import './CoverCard.css'

function CoverCard({ title, subtitle, cover, onClick }) {
  return (
    <button className="cover-card" type="button" onClick={onClick}>
      <span className="cover-card__image-wrap">
        <img className="cover-card__image" src={cover} alt={title} />
        <span className="cover-card__play">
          <Play size={18} fill="currentColor" />
        </span>
      </span>
      <span className="cover-card__title">{title}</span>
      {subtitle ? <span className="cover-card__subtitle">{subtitle}</span> : null}
    </button>
  )
}

export default CoverCard
```

## 5. 新增 `src/components/common/CoverCard.css`

```css
.cover-card {
  display: grid;
  gap: 10px;
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
}

.cover-card__image-wrap {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: #e5e7eb;
}

.cover-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 180ms ease;
}

.cover-card:hover .cover-card__image {
  transform: scale(1.04);
}

.cover-card__play {
  position: absolute;
  right: 10px;
  bottom: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgb(229 72 72 / 92%);
  color: #ffffff;
}

.cover-card__title {
  display: -webkit-box;
  overflow: hidden;
  font-weight: 600;
  line-height: 1.4;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.cover-card__subtitle {
  color: var(--color-muted);
  font-size: 13px;
}
```

## 6. Git 指令

```bash
git checkout -b feat/style-system
git add .
git commit -m "feat: add style system and cover card"
git push -u origin feat/style-system
```

高阶知识：CSS 变量适合做主题系统。后续如果想做暗色模式，只要覆盖 `:root` 里的变量即可。



---

# 第 4 天：Axios 请求层

## 1. 新增 `.env`

```env
VITE_API_BASE_URL=http://localhost:3000
```

## 2. 新增 `src/services/request.js`

```js
import axios from 'axios'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
})

request.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message || error.message || '请求失败，请稍后重试'

    return Promise.reject(new Error(message))
  },
)

export default request
```

## 3. 新增 `src/services/modules/home.js`

```js
import request from '../request'

export function getBanners() {
  return request.get('/banner')
}

export function getPersonalizedPlaylists(limit = 12) {
  return request.get('/personalized', {
    params: { limit },
  })
}

export function getNewSongs(limit = 10) {
  return request.get('/personalized/newsong', {
    params: { limit },
  })
}
```

## 4. 新增 `src/services/modules/search.js`

```js
import request from '../request'

export function searchMusic({ keywords, type = 1, limit = 30, offset = 0 }) {
  return request.get('/search', {
    params: {
      keywords,
      type,
      limit,
      offset,
    },
  })
}
```

## 5. 新增 `src/services/modules/playlist.js`

```js
import request from '../request'

export function getPlaylistDetail(id) {
  return request.get('/playlist/detail', {
    params: { id },
  })
}
```

## 6. 新增 `src/services/modules/ranking.js`

```js
import request from '../request'

export function getToplist() {
  return request.get('/toplist')
}
```

## 7. 新增 `src/services/modules/song.js`

```js
import request from '../request'

export function getSongUrl(id) {
  return request.get('/song/url', {
    params: { id },
  })
}

export function getSongDetail(ids) {
  return request.get('/song/detail', {
    params: { ids },
  })
}
```

## 8. Git 指令

```bash
git checkout -b feat/request-layer
git add .
git commit -m "feat: add api request layer"
git push -u origin feat/request-layer
```

高阶知识：请求层统一封装后，页面只关心业务函数，例如 `getPlaylistDetail(id)`，不关心 baseURL、超时、错误结构。



---

# 第 5 天：首页推荐

## 1. 新增 `src/utils/format.js`

```js
export function formatCount(count = 0) {
  if (count >= 100000000) return `${(count / 100000000).toFixed(1)}亿`
  if (count >= 10000) return `${Math.round(count / 10000)}万`
  return String(count)
}
```

## 2. 新增 `src/hooks/useAsync.js`

```js
import { useCallback, useEffect, useState } from 'react'

export function useAsync(asyncFn, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const run = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await asyncFn()
      setData(result)
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }, deps)

  useEffect(() => {
    run()
  }, [run])

  return { data, loading, error, retry: run }
}
```

## 3. 新增 `src/components/common/StateView.jsx`

```jsx
function StateView({ loading, error, empty, onRetry, children }) {
  if (loading) return <div className="state-view">加载中...</div>

  if (error) {
    return (
      <div className="state-view">
        <p>{error.message}</p>
        <button className="button" type="button" onClick={onRetry}>
          重试
        </button>
      </div>
    )
  }

  if (empty) return <div className="state-view">暂无数据</div>

  return children
}

export default StateView
```

## 4. 新增 `src/components/common/StateView.css` 并在 `main.jsx` 引入

```css
.state-view {
  display: grid;
  place-items: center;
  min-height: 180px;
  color: var(--color-muted);
}
```

## 5. 替换 `src/pages/Home/Home.jsx`

```jsx
import { useNavigate } from 'react-router-dom'
import CoverCard from '../../components/common/CoverCard.jsx'
import StateView from '../../components/common/StateView.jsx'
import { getPersonalizedPlaylists } from '../../services/modules/home.js'
import { formatCount } from '../../utils/format.js'
import { useAsync } from '../../hooks/useAsync.js'

function Home() {
  const navigate = useNavigate()
  const { data, loading, error, retry } = useAsync(() => getPersonalizedPlaylists(12), [])
  const playlists = data?.result || []

  return (
    <section>
      <h1 className="page-title">发现音乐</h1>

      <h2 className="section-title">推荐歌单</h2>
      <StateView loading={loading} error={error} empty={!playlists.length} onRetry={retry}>
        <div className="grid-list">
          {playlists.map((item) => (
            <CoverCard
              key={item.id}
              title={item.name}
              subtitle={`${formatCount(item.playCount)} 次播放`}
              cover={item.picUrl}
              onClick={() => navigate(`/playlist/${item.id}`)}
            />
          ))}
        </div>
      </StateView>
    </section>
  )
}

export default Home
```

## 6. Git 指令

```bash
git checkout -b feat/home-recommend
git add .
git commit -m "feat: add home recommendations"
git push -u origin feat/home-recommend
```

高阶知识：`useAsync` 是自定义 Hook，把加载、错误、重试逻辑抽出来，页面会干净很多。



---

# 第 6 天：搜索页

## 1. 新增 `src/hooks/useDebounce.js`

```js
import { useEffect, useState } from 'react'

export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => window.clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
```

## 2. 新增 `src/hooks/useLocalStorage.js`

```js
import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : initialValue
  })

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
```

## 3. 替换 `src/pages/Search/Search.jsx`

```jsx
import { useEffect, useState } from 'react'
import { Search as SearchIcon } from 'lucide-react'
import { searchMusic } from '../../services/modules/search.js'
import { useDebounce } from '../../hooks/useDebounce.js'
import { useLocalStorage } from '../../hooks/useLocalStorage.js'
import './Search.css'

function Search() {
  const [keyword, setKeyword] = useState('')
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useLocalStorage('search-history', [])
  const debouncedKeyword = useDebounce(keyword.trim(), 500)

  useEffect(() => {
    if (!debouncedKeyword) {
      setSongs([])
      return
    }

    let ignore = false

    async function runSearch() {
      setLoading(true)
      const res = await searchMusic({ keywords: debouncedKeyword, type: 1 })
      if (!ignore) {
        setSongs(res.result?.songs || [])
        setHistory((prev) => [debouncedKeyword, ...prev.filter((item) => item !== debouncedKeyword)].slice(0, 8))
        setLoading(false)
      }
    }

    runSearch()

    return () => {
      ignore = true
    }
  }, [debouncedKeyword, setHistory])

  return (
    <section>
      <h1 className="page-title">搜索</h1>

      <label className="search-box">
        <SearchIcon size={18} />
        <input
          value={keyword}
          placeholder="搜索歌曲、歌手、专辑"
          onChange={(event) => setKeyword(event.target.value)}
        />
      </label>

      {history.length ? (
        <div className="search-history">
          {history.map((item) => (
            <button key={item} type="button" onClick={() => setKeyword(item)}>
              {item}
            </button>
          ))}
        </div>
      ) : null}

      <div className="song-list">
        {loading ? <p className="muted">搜索中...</p> : null}
        {songs.map((song) => (
          <div className="song-row" key={song.id}>
            <strong>{song.name}</strong>
            <span>{song.artists?.map((artist) => artist.name).join(' / ')}</span>
            <span>{song.album?.name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Search
```

## 4. 新增 `src/pages/Search/Search.css`

```css
.search-box {
  display: flex;
  align-items: center;
  gap: 10px;
  max-width: 560px;
  height: 44px;
  padding: 0 14px;
  border: 1px solid var(--color-border);
  border-radius: 22px;
  background: #ffffff;
}

.search-box input {
  flex: 1;
  min-width: 0;
  border: 0;
  outline: 0;
}

.search-history {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0 24px;
}

.search-history button {
  height: 30px;
  padding: 0 12px;
  border: 1px solid var(--color-border);
  border-radius: 15px;
  background: #ffffff;
}

.song-list {
  display: grid;
  gap: 8px;
}

.song-row {
  display: grid;
  grid-template-columns: 2fr 1.2fr 1.5fr;
  gap: 12px;
  align-items: center;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  background: #ffffff;
}
```

## 5. Git 指令

```bash
git checkout -b feat/search-page
git add .
git commit -m "feat: add search page"
git push -u origin feat/search-page
```

高阶知识：`ignore` 标记可以避免旧请求晚返回后覆盖新搜索结果，这是接口竞态的一种基础处理方式。



---

# 第 7 天：歌单详情

## 1. 新增 `src/components/music/SongTable.jsx`

```jsx
import { Play } from 'lucide-react'
import './SongTable.css'

function SongTable({ songs, onPlay }) {
  return (
    <div className="song-table">
      {songs.map((song, index) => (
        <div className="song-table__row" key={song.id}>
          <span className="song-table__index">{String(index + 1).padStart(2, '0')}</span>
          <button type="button" className="song-table__play" onClick={() => onPlay(song)}>
            <Play size={16} fill="currentColor" />
          </button>
          <strong>{song.name}</strong>
          <span>{song.ar?.map((artist) => artist.name).join(' / ')}</span>
          <span>{song.al?.name}</span>
        </div>
      ))}
    </div>
  )
}

export default SongTable
```

## 2. 新增 `src/components/music/SongTable.css`

```css
.song-table {
  display: grid;
  gap: 6px;
}

.song-table__row {
  display: grid;
  grid-template-columns: 42px 36px 1.6fr 1fr 1fr;
  gap: 12px;
  align-items: center;
  min-height: 48px;
  padding: 0 14px;
  border-radius: var(--radius-md);
  background: #ffffff;
}

.song-table__index {
  color: var(--color-muted);
}

.song-table__play {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 50%;
  background: #f3f4f6;
  color: var(--color-primary);
}
```

## 3. 替换 `src/pages/PlaylistDetail/PlaylistDetail.jsx`

```jsx
import { useParams } from 'react-router-dom'
import { Play } from 'lucide-react'
import SongTable from '../../components/music/SongTable.jsx'
import StateView from '../../components/common/StateView.jsx'
import { getPlaylistDetail } from '../../services/modules/playlist.js'
import { useAsync } from '../../hooks/useAsync.js'
import { formatCount } from '../../utils/format.js'
import './PlaylistDetail.css'

function PlaylistDetail() {
  const { id } = useParams()
  const { data, loading, error, retry } = useAsync(() => getPlaylistDetail(id), [id])
  const playlist = data?.playlist
  const songs = playlist?.tracks || []

  function handlePlay(song) {
    console.log('第 8 天会接入播放器状态', song)
  }

  return (
    <StateView loading={loading} error={error} empty={!playlist} onRetry={retry}>
      {playlist ? (
        <section className="playlist-detail">
          <div className="playlist-hero">
            <img src={playlist.coverImgUrl} alt={playlist.name} />
            <div>
              <h1>{playlist.name}</h1>
              <p className="muted">{playlist.description || '暂无简介'}</p>
              <p className="muted">{formatCount(playlist.playCount)} 次播放</p>
              <button className="button" type="button" onClick={() => handlePlay(songs[0])}>
                <Play size={16} fill="currentColor" />
                播放全部
              </button>
            </div>
          </div>

          <SongTable songs={songs} onPlay={handlePlay} />
        </section>
      ) : null}
    </StateView>
  )
}

export default PlaylistDetail
```

## 4. 新增 `src/pages/PlaylistDetail/PlaylistDetail.css`

```css
.playlist-detail {
  display: grid;
  gap: 28px;
}

.playlist-hero {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}

.playlist-hero img {
  width: 220px;
  aspect-ratio: 1;
  border-radius: var(--radius-md);
  object-fit: cover;
}

.playlist-hero h1 {
  margin: 0 0 12px;
  font-size: 30px;
}

.playlist-hero p {
  max-width: 760px;
  line-height: 1.7;
}
```

## 5. Git 指令

```bash
git checkout -b feat/playlist-detail
git add .
git commit -m "feat: add playlist detail page"
git push -u origin feat/playlist-detail
```

高阶知识：详情页用 URL 参数驱动状态，刷新页面也能根据 `/playlist/:id` 重新拉取数据。



---

# 第 8 天：播放器全局状态

## 1. 修改 `src/main.jsx`

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { store } from './store/index.js'
import './styles/variables.css'
import './styles/reset.css'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)
```

## 2. 新增 `src/store/index.js`

```js
import { configureStore } from '@reduxjs/toolkit'
import playerReducer from './modules/playerSlice.js'

export const store = configureStore({
  reducer: {
    player: playerReducer,
  },
})
```

## 3. 新增 `src/store/modules/playerSlice.js`

```js
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentSong: null,
  playlist: [],
  playing: false,
  mode: 'sequence',
}

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    playSong(state, action) {
      const song = action.payload
      state.currentSong = song
      state.playing = true

      if (!state.playlist.some((item) => item.id === song.id)) {
        state.playlist.push(song)
      }
    },
    playPlaylist(state, action) {
      const songs = action.payload
      state.playlist = songs
      state.currentSong = songs[0] || null
      state.playing = Boolean(songs[0])
    },
    setPlaying(state, action) {
      state.playing = action.payload
    },
    setMode(state, action) {
      state.mode = action.payload
    },
    removeFromPlaylist(state, action) {
      state.playlist = state.playlist.filter((song) => song.id !== action.payload)
      if (state.currentSong?.id === action.payload) {
        state.currentSong = state.playlist[0] || null
      }
    },
    clearPlaylist(state) {
      state.playlist = []
      state.currentSong = null
      state.playing = false
    },
    playNext(state) {
      if (!state.playlist.length || !state.currentSong) return

      const currentIndex = state.playlist.findIndex((song) => song.id === state.currentSong.id)
      const nextIndex = currentIndex >= state.playlist.length - 1 ? 0 : currentIndex + 1
      state.currentSong = state.playlist[nextIndex]
      state.playing = true
    },
    playPrev(state) {
      if (!state.playlist.length || !state.currentSong) return

      const currentIndex = state.playlist.findIndex((song) => song.id === state.currentSong.id)
      const prevIndex = currentIndex <= 0 ? state.playlist.length - 1 : currentIndex - 1
      state.currentSong = state.playlist[prevIndex]
      state.playing = true
    },
  },
})

export const {
  playSong,
  playPlaylist,
  setPlaying,
  setMode,
  removeFromPlaylist,
  clearPlaylist,
  playNext,
  playPrev,
} = playerSlice.actions

export default playerSlice.reducer
```

## 4. 修改 `src/pages/PlaylistDetail/PlaylistDetail.jsx`

把 `handlePlay` 改成：

```jsx
import { useDispatch } from 'react-redux'
import { playPlaylist, playSong } from '../../store/modules/playerSlice.js'
```

组件内加入：

```jsx
const dispatch = useDispatch()

function handlePlay(song) {
  dispatch(playSong(song))
}

function handlePlayAll() {
  dispatch(playPlaylist(songs))
}
```

播放全部按钮改成：

```jsx
<button className="button" type="button" onClick={handlePlayAll}>
  <Play size={16} fill="currentColor" />
  播放全部
</button>
```

## 5. Git 指令

```bash
git checkout -b feat/player-store
git add .
git commit -m "feat: add player store"
git push -u origin feat/player-store
```

高阶知识：Redux Toolkit 里可以直接写 `state.playing = true`，底层由 Immer 转成不可变更新。



---

# 第 9 天：底部播放器

## 1. 新增 `src/components/player/PlayerBar.jsx`

```jsx
import { useEffect, useRef } from 'react'
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { getSongUrl } from '../../services/modules/song.js'
import { playNext, playPrev, setPlaying } from '../../store/modules/playerSlice.js'
import './PlayerBar.css'

function PlayerBar() {
  const audioRef = useRef(null)
  const dispatch = useDispatch()
  const { currentSong, playing } = useSelector((state) => state.player)

  useEffect(() => {
    if (!currentSong) return

    async function loadSongUrl() {
      const res = await getSongUrl(currentSong.id)
      const url = res.data?.[0]?.url
      if (url && audioRef.current) {
        audioRef.current.src = url
        audioRef.current.play()
      }
    }

    loadSongUrl()
  }, [currentSong])

  useEffect(() => {
    if (!audioRef.current) return
    if (playing) audioRef.current.play()
    else audioRef.current.pause()
  }, [playing])

  function togglePlay() {
    dispatch(setPlaying(!playing))
  }

  return (
    <div className="player-bar">
      <audio ref={audioRef} onEnded={() => dispatch(playNext())} />

      <div className="player-song">
        {currentSong ? (
          <>
            <strong>{currentSong.name}</strong>
            <span>{currentSong.ar?.map((artist) => artist.name).join(' / ')}</span>
          </>
        ) : (
          <span className="muted">请选择歌曲播放</span>
        )}
      </div>

      <div className="player-controls">
        <button type="button" onClick={() => dispatch(playPrev())}>
          <SkipBack size={20} />
        </button>
        <button type="button" className="player-play" onClick={togglePlay} disabled={!currentSong}>
          {playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
        </button>
        <button type="button" onClick={() => dispatch(playNext())}>
          <SkipForward size={20} />
        </button>
      </div>
    </div>
  )
}

export default PlayerBar
```

## 2. 新增 `src/components/player/PlayerBar.css`

```css
.player-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 18px;
  align-items: center;
  width: 100%;
}

.player-song {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.player-song span,
.player-song strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.player-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.player-controls button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 0;
  border-radius: 50%;
  background: #f3f4f6;
  color: #1f2329;
}

.player-controls .player-play {
  width: 42px;
  height: 42px;
  background: var(--color-primary);
  color: #ffffff;
}
```

## 3. 修改 `src/layouts/MainLayout.jsx`

```jsx
import PlayerBar from '../components/player/PlayerBar.jsx'
```

把底部占位替换成：

```jsx
<footer className="player-placeholder">
  <PlayerBar />
</footer>
```

## 4. Git 指令

```bash
git checkout -b feat/player-bar
git add .
git commit -m "feat: add bottom player bar"
git push -u origin feat/player-bar
```

高阶知识：浏览器限制自动播放，所以必须由用户点击歌曲触发音频播放流程，否则 `audio.play()` 可能被拒绝。



---

# 第 10 天：进度和音量

## 1. 修改 `src/utils/format.js`

追加：

```js
export function formatDuration(seconds = 0) {
  const safeSeconds = Number.isFinite(seconds) ? seconds : 0
  const minute = Math.floor(safeSeconds / 60)
  const second = Math.floor(safeSeconds % 60)
  return `${minute}:${String(second).padStart(2, '0')}`
}
```

## 2. 替换 `src/components/player/PlayerBar.jsx`

```jsx
import { useEffect, useRef, useState } from 'react'
import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { getSongUrl } from '../../services/modules/song.js'
import { playNext, playPrev, setPlaying } from '../../store/modules/playerSlice.js'
import { formatDuration } from '../../utils/format.js'
import './PlayerBar.css'

function PlayerBar() {
  const audioRef = useRef(null)
  const dispatch = useDispatch()
  const { currentSong, playing } = useSelector((state) => state.player)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)

  useEffect(() => {
    if (!currentSong) return

    async function loadSongUrl() {
      const res = await getSongUrl(currentSong.id)
      const url = res.data?.[0]?.url
      if (url && audioRef.current) {
        audioRef.current.src = url
        audioRef.current.volume = volume
        audioRef.current.play()
      }
    }

    loadSongUrl()
  }, [currentSong, volume])

  useEffect(() => {
    if (!audioRef.current) return
    if (playing) audioRef.current.play()
    else audioRef.current.pause()
  }, [playing])

  function handleTimeUpdate() {
    setCurrentTime(audioRef.current.currentTime)
  }

  function handleLoadedMetadata() {
    setDuration(audioRef.current.duration)
  }

  function handleProgressChange(event) {
    const nextTime = Number(event.target.value)
    audioRef.current.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  function handleVolumeChange(event) {
    const nextVolume = Number(event.target.value)
    setVolume(nextVolume)
    audioRef.current.volume = nextVolume
  }

  return (
    <div className="player-bar">
      <audio
        ref={audioRef}
        onEnded={() => dispatch(playNext())}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
      />

      <div className="player-song">
        {currentSong ? (
          <>
            <strong>{currentSong.name}</strong>
            <span>{currentSong.ar?.map((artist) => artist.name).join(' / ')}</span>
          </>
        ) : (
          <span className="muted">请选择歌曲播放</span>
        )}
      </div>

      <div className="player-center">
        <div className="player-controls">
          <button type="button" onClick={() => dispatch(playPrev())}>
            <SkipBack size={20} />
          </button>
          <button type="button" className="player-play" onClick={() => dispatch(setPlaying(!playing))} disabled={!currentSong}>
            {playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
          </button>
          <button type="button" onClick={() => dispatch(playNext())}>
            <SkipForward size={20} />
          </button>
        </div>

        <div className="player-progress">
          <span>{formatDuration(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleProgressChange}
          />
          <span>{formatDuration(duration)}</span>
        </div>
      </div>

      <label className="player-volume">
        <Volume2 size={18} />
        <input min="0" max="1" step="0.01" type="range" value={volume} onChange={handleVolumeChange} />
      </label>
    </div>
  )
}

export default PlayerBar
```

## 3. 追加 `src/components/player/PlayerBar.css`

```css
.player-center {
  display: grid;
  gap: 6px;
  justify-items: center;
}

.player-progress {
  display: grid;
  grid-template-columns: 42px 280px 42px;
  gap: 8px;
  align-items: center;
  color: var(--color-muted);
  font-size: 12px;
}

.player-progress input,
.player-volume input {
  width: 100%;
}

.player-volume {
  display: grid;
  grid-template-columns: 20px 120px;
  gap: 8px;
  align-items: center;
  justify-self: end;
}
```

## 4. Git 指令

```bash
git checkout -b feat/player-progress
git add .
git commit -m "feat: add player progress and volume"
git push -u origin feat/player-progress
```

高阶知识：进度条是 React 状态和 DOM 音频状态的协作，真实播放时间以 `audio.currentTime` 为准。



---

# 第 11 天：播放列表和播放模式

## 1. 修改 `src/store/modules/playerSlice.js`

把 `playNext` 替换为：

```js
playNext(state) {
  if (!state.playlist.length || !state.currentSong) return

  const currentIndex = state.playlist.findIndex((song) => song.id === state.currentSong.id)

  if (state.mode === 'random') {
    const randomIndex = Math.floor(Math.random() * state.playlist.length)
    state.currentSong = state.playlist[randomIndex]
    state.playing = true
    return
  }

  if (state.mode === 'single') {
    state.playing = true
    return
  }

  const nextIndex = currentIndex >= state.playlist.length - 1 ? 0 : currentIndex + 1
  state.currentSong = state.playlist[nextIndex]
  state.playing = true
},
```

## 2. 新增 `src/components/player/PlayQueue.jsx`

```jsx
import { Trash2, X } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPlaylist } from '../../store/modules/playerSlice.js'
import './PlayQueue.css'

function PlayQueue({ open, onClose }) {
  const dispatch = useDispatch()
  const playlist = useSelector((state) => state.player.playlist)
  const currentSong = useSelector((state) => state.player.currentSong)

  if (!open) return null

  return (
    <div className="queue-mask">
      <aside className="queue-panel">
        <header>
          <strong>播放列表</strong>
          <button type="button" onClick={onClose}>
            <X size={18} />
          </button>
        </header>

        <div className="queue-list">
          {playlist.map((song) => (
            <div className={song.id === currentSong?.id ? 'queue-row active' : 'queue-row'} key={song.id}>
              <span>{song.name}</span>
              <button type="button" onClick={() => dispatch(removeFromPlaylist(song.id))}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}

export default PlayQueue
```

## 3. 新增 `src/components/player/PlayQueue.css`

```css
.queue-mask {
  position: fixed;
  inset: 0;
  z-index: 20;
  background: rgb(0 0 0 / 18%);
}

.queue-panel {
  position: absolute;
  right: 0;
  top: 0;
  width: 360px;
  height: 100%;
  padding: 18px;
  background: #ffffff;
  box-shadow: -10px 0 30px rgb(0 0 0 / 12%);
}

.queue-panel header,
.queue-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.queue-panel button,
.queue-row button {
  border: 0;
  background: transparent;
}

.queue-list {
  display: grid;
  gap: 6px;
  margin-top: 18px;
}

.queue-row {
  padding: 10px;
  border-radius: var(--radius-md);
}

.queue-row.active {
  background: #fff1f1;
  color: var(--color-primary);
}
```

## 4. 修改 `PlayerBar.jsx`

新增：

```jsx
import { ListMusic, Repeat, Repeat1, Shuffle } from 'lucide-react'
import { useState } from 'react'
import PlayQueue from './PlayQueue.jsx'
import { setMode } from '../../store/modules/playerSlice.js'
```

组件内：

```jsx
const [queueOpen, setQueueOpen] = useState(false)
const mode = useSelector((state) => state.player.mode)

const modeIcon = {
  sequence: <Repeat size={18} />,
  single: <Repeat1 size={18} />,
  random: <Shuffle size={18} />,
}

function toggleMode() {
  const nextMode = mode === 'sequence' ? 'single' : mode === 'single' ? 'random' : 'sequence'
  dispatch(setMode(nextMode))
}
```

在音量区域旁边加入：

```jsx
<button type="button" className="player-tool" onClick={toggleMode}>
  {modeIcon[mode]}
</button>
<button type="button" className="player-tool" onClick={() => setQueueOpen(true)}>
  <ListMusic size={18} />
</button>
<PlayQueue open={queueOpen} onClose={() => setQueueOpen(false)} />
```

## 5. Git 指令

```bash
git checkout -b feat/play-queue
git add .
git commit -m "feat: add play queue and modes"
git push -u origin feat/play-queue
```

高阶知识：播放模式是有限状态，真实项目里也可以用状态机思维来管理。



---

# 第 12 天：排行榜

## 1. 替换 `src/pages/Ranking/Ranking.jsx`

```jsx
import { useNavigate } from 'react-router-dom'
import CoverCard from '../../components/common/CoverCard.jsx'
import StateView from '../../components/common/StateView.jsx'
import { useAsync } from '../../hooks/useAsync.js'
import { getToplist } from '../../services/modules/ranking.js'

function Ranking() {
  const navigate = useNavigate()
  const { data, loading, error, retry } = useAsync(getToplist, [])
  const list = data?.list || []

  return (
    <section>
      <h1 className="page-title">排行榜</h1>

      <StateView loading={loading} error={error} empty={!list.length} onRetry={retry}>
        <div className="grid-list">
          {list.map((item) => (
            <CoverCard
              key={item.id}
              title={item.name}
              subtitle={item.updateFrequency}
              cover={item.coverImgUrl}
              onClick={() => navigate(`/playlist/${item.id}`)}
            />
          ))}
        </div>
      </StateView>
    </section>
  )
}

export default Ranking
```

## 2. 新增骨架屏 `src/components/common/SkeletonGrid.jsx`

```jsx
import './SkeletonGrid.css'

function SkeletonGrid({ count = 12 }) {
  return (
    <div className="grid-list">
      {Array.from({ length: count }).map((_, index) => (
        <div className="skeleton-card" key={index}>
          <div />
          <span />
          <span />
        </div>
      ))}
    </div>
  )
}

export default SkeletonGrid
```

## 3. 新增 `src/components/common/SkeletonGrid.css`

```css
.skeleton-card {
  display: grid;
  gap: 10px;
}

.skeleton-card div,
.skeleton-card span {
  border-radius: var(--radius-md);
  background: linear-gradient(90deg, #eef0f4, #f7f8fa, #eef0f4);
  background-size: 200% 100%;
  animation: skeleton-loading 1.2s infinite;
}

.skeleton-card div {
  aspect-ratio: 1;
}

.skeleton-card span {
  height: 16px;
}

.skeleton-card span:last-child {
  width: 60%;
}

@keyframes skeleton-loading {
  to {
    background-position-x: -200%;
  }
}
```

## 4. 使用骨架屏

在首页或排行榜页中可以写：

```jsx
if (loading) return <SkeletonGrid count={12} />
```

## 5. Git 指令

```bash
git checkout -b feat/ranking-page
git add .
git commit -m "feat: add ranking page"
git push -u origin feat/ranking-page
```

高阶知识：骨架屏比单纯文字 loading 更稳定，因为页面布局不会在数据回来后突然大幅跳动。



---

# 第 13 天：登录和用户页

## 1. 新增 `src/store/modules/userSlice.js`

```js
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  profile: JSON.parse(localStorage.getItem('user-profile') || 'null'),
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login(state, action) {
      state.profile = action.payload
      localStorage.setItem('user-profile', JSON.stringify(action.payload))
    },
    logout(state) {
      state.profile = null
      localStorage.removeItem('user-profile')
    },
  },
})

export const { login, logout } = userSlice.actions
export default userSlice.reducer
```

## 2. 修改 `src/store/index.js`

```js
import { configureStore } from '@reduxjs/toolkit'
import playerReducer from './modules/playerSlice.js'
import userReducer from './modules/userSlice.js'

export const store = configureStore({
  reducer: {
    player: playerReducer,
    user: userReducer,
  },
})
```

## 3. 新增 `src/components/common/LoginModal.jsx`

```jsx
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { login } from '../../store/modules/userSlice.js'
import './LoginModal.css'

function LoginModal({ open, onClose }) {
  const dispatch = useDispatch()
  const [nickname, setNickname] = useState('')

  if (!open) return null

  function handleSubmit(event) {
    event.preventDefault()
    dispatch(
      login({
        nickname,
        avatarUrl: `https://api.dicebear.com/8.x/initials/svg?seed=${nickname}`,
      }),
    )
    onClose()
  }

  return (
    <div className="modal-mask">
      <form className="login-modal" onSubmit={handleSubmit}>
        <h2>模拟登录</h2>
        <input value={nickname} placeholder="输入昵称" onChange={(event) => setNickname(event.target.value)} />
        <button className="button" type="submit" disabled={!nickname.trim()}>
          登录
        </button>
      </form>
    </div>
  )
}

export default LoginModal
```

## 4. 新增 `src/components/common/LoginModal.css`

```css
.modal-mask {
  position: fixed;
  inset: 0;
  z-index: 30;
  display: grid;
  place-items: center;
  background: rgb(0 0 0 / 25%);
}

.login-modal {
  display: grid;
  gap: 16px;
  width: min(360px, calc(100vw - 32px));
  padding: 24px;
  border-radius: var(--radius-md);
  background: #ffffff;
}

.login-modal input {
  height: 40px;
  padding: 0 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}
```

## 5. 替换 `src/pages/User/User.jsx`

```jsx
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import LoginModal from '../../components/common/LoginModal.jsx'
import { logout } from '../../store/modules/userSlice.js'
import './User.css'

function User() {
  const [loginOpen, setLoginOpen] = useState(false)
  const dispatch = useDispatch()
  const profile = useSelector((state) => state.user.profile)

  return (
    <section>
      <h1 className="page-title">我的音乐</h1>

      {profile ? (
        <div className="user-card surface">
          <img src={profile.avatarUrl} alt={profile.nickname} />
          <div>
            <h2>{profile.nickname}</h2>
            <p className="muted">这里后续可以展示收藏歌单、播放历史和喜欢的音乐。</p>
            <button className="button" type="button" onClick={() => dispatch(logout())}>
              退出登录
            </button>
          </div>
        </div>
      ) : (
        <button className="button" type="button" onClick={() => setLoginOpen(true)}>
          登录
        </button>
      )}

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </section>
  )
}

export default User
```

## 6. 新增 `src/pages/User/User.css`

```css
.user-card {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 20px;
  align-items: center;
  padding: 20px;
}

.user-card img {
  width: 96px;
  height: 96px;
  border-radius: 50%;
}
```

## 7. Git 指令

```bash
git checkout -b feat/auth-user
git add .
git commit -m "feat: add mock auth and user page"
git push -u origin feat/auth-user
```

高阶知识：这里用的是模拟登录，真实项目不要把敏感 token 明文随便存储，至少要考虑有效期、刷新和退出清理。



---

# 第 14 天：响应式适配

## 1. 修改 `src/layouts/MainLayout.css`

追加：

```css
@media (max-width: 900px) {
  .main-layout {
    grid-template-columns: 72px minmax(0, 1fr);
  }

  .brand span,
  .nav-link span {
    display: none;
  }

  .brand,
  .nav-link {
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .main-layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
  }

  .brand {
    margin-bottom: 0;
  }

  .nav-list {
    display: flex;
    overflow-x: auto;
  }

  .main-panel {
    grid-template-rows: 56px minmax(0, 1fr) auto;
  }

  .page-shell {
    padding: 18px;
  }
}
```

## 2. 修改 `src/components/music/SongTable.css`

追加：

```css
@media (max-width: 760px) {
  .song-table__row {
    grid-template-columns: 34px 32px minmax(0, 1fr);
  }

  .song-table__row span:nth-last-child(-n + 2) {
    display: none;
  }
}
```

## 3. 修改 `src/components/player/PlayerBar.css`

追加：

```css
@media (max-width: 760px) {
  .player-bar {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 10px 0;
  }

  .player-progress {
    grid-template-columns: 38px minmax(120px, 1fr) 38px;
    width: 100%;
  }

  .player-volume {
    display: none;
  }
}
```

## 4. 修改 `src/pages/PlaylistDetail/PlaylistDetail.css`

追加：

```css
@media (max-width: 760px) {
  .playlist-hero {
    grid-template-columns: 1fr;
  }

  .playlist-hero img {
    width: min(220px, 100%);
  }
}
```

## 5. Git 指令

```bash
git checkout -b feat/responsive-layout
git add .
git commit -m "feat: add responsive layout"
git push -u origin feat/responsive-layout
```

高阶知识：响应式不是单纯加媒体查询，优先写天然自适应布局，再用媒体查询处理结构变化。



---

# 第 15 天：性能优化

## 1. 替换 `src/router/index.jsx`

```jsx
import { lazy, Suspense } from 'react'
import { Navigate, useRoutes } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout.jsx'

const Home = lazy(() => import('../pages/Home/Home.jsx'))
const Search = lazy(() => import('../pages/Search/Search.jsx'))
const PlaylistDetail = lazy(() => import('../pages/PlaylistDetail/PlaylistDetail.jsx'))
const Ranking = lazy(() => import('../pages/Ranking/Ranking.jsx'))
const User = lazy(() => import('../pages/User/User.jsx'))
const NotFound = lazy(() => import('../pages/NotFound/NotFound.jsx'))

function LazyPage({ children }) {
  return <Suspense fallback={<div className="state-view">页面加载中...</div>}>{children}</Suspense>
}

export function AppRoutes() {
  return useRoutes([
    {
      path: '/',
      element: <MainLayout />,
      children: [
        { index: true, element: <Navigate to="/home" replace /> },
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
```

## 2. 修改 `CoverCard.jsx`

给图片增加懒加载：

```jsx
<img className="cover-card__image" src={cover} alt={title} loading="lazy" />
```

## 3. 在 `SongTable.jsx` 中使用 `memo`

```jsx
import { memo } from 'react'
import { Play } from 'lucide-react'
import './SongTable.css'

function SongTable({ songs, onPlay }) {
  return (
    <div className="song-table">
      {songs.map((song, index) => (
        <div className="song-table__row" key={song.id}>
          <span className="song-table__index">{String(index + 1).padStart(2, '0')}</span>
          <button type="button" className="song-table__play" onClick={() => onPlay(song)}>
            <Play size={16} fill="currentColor" />
          </button>
          <strong>{song.name}</strong>
          <span>{song.ar?.map((artist) => artist.name).join(' / ')}</span>
          <span>{song.al?.name}</span>
        </div>
      ))}
    </div>
  )
}

export default memo(SongTable)
```

## 4. Git 指令

```bash
git checkout -b perf/basic-optimization
git add .
git commit -m "perf: optimize route loading and images"
git push -u origin perf/basic-optimization
```

高阶知识：`memo` 不是越多越好，只有当组件渲染成本较高、props 相对稳定时才值得使用。



---

# 第 16 天：错误处理

## 1. 新增 `src/components/common/ErrorBoundary.jsx`

```jsx
import { Component } from 'react'

class ErrorBoundary extends Component {
  state = {
    hasError: false,
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('页面渲染错误', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="state-view">
          <p>页面出现错误，请刷新后重试。</p>
          <button className="button" type="button" onClick={() => window.location.reload()}>
            刷新页面
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
```

## 2. 修改 `src/App.jsx`

```jsx
import ErrorBoundary from './components/common/ErrorBoundary.jsx'
import { AppRoutes } from './router/index.jsx'

function App() {
  return (
    <ErrorBoundary>
      <AppRoutes />
    </ErrorBoundary>
  )
}

export default App
```

## 3. 替换 `src/pages/NotFound/NotFound.jsx`

```jsx
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="app">
      <h1>404</h1>
      <p className="muted">页面不存在或已经被移动。</p>
      <Link className="button" to="/home">
        回到首页
      </Link>
    </main>
  )
}

export default NotFound
```

## 4. 修改 `PlayerBar.jsx` 的歌曲加载

```jsx
async function loadSongUrl() {
  try {
    const res = await getSongUrl(currentSong.id)
    const url = res.data?.[0]?.url
    if (url && audioRef.current) {
      audioRef.current.src = url
      audioRef.current.volume = volume
      audioRef.current.play()
    }
  } catch (error) {
    console.error(error)
    dispatch(setPlaying(false))
  }
}
```

## 5. Git 指令

```bash
git checkout -b feat/error-states
git add .
git commit -m "feat: add error boundary and not found page"
git push -u origin feat/error-states
```

高阶知识：Error Boundary 只能捕获渲染阶段错误，捕获不了异步请求错误，所以接口错误仍然要在请求或组件里处理。



---

# 第 17 天：构建和部署

## 1. 新增 `vite.config.js`

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
  },
})
```

如果你部署到 GitHub Pages，并且仓库名不是根路径，要改成：

```js
export default defineConfig({
  base: '/netease-cloud-music-practice/',
  plugins: [react()],
})
```

## 2. 新增 `.github/workflows/deploy.yml`

```yml
name: Deploy

on:
  push:
    branches:
      - main

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install
        run: npm ci

      - name: Build
        run: npm run build
```

## 3. 修改 `README.md`

追加以下内容：

````md
## 本地运行

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
npm run preview
```

## 环境变量

复制 `.env.example` 为 `.env`，然后填写接口地址：

```env
VITE_API_BASE_URL=http://localhost:3000
```
````

## 4. Git 指令

```bash
git checkout -b chore/deploy
npm run lint
npm run build
git add .
git commit -m "chore: add build and deploy config"
git push -u origin chore/deploy
```

高阶知识：CI 是自动化检查，CD 是自动化部署。先让 GitHub Actions 能自动构建，是进入真实工程流程的重要一步。



---

# 第 18 天：项目复盘和作品集

第 18 天主要写文档和整理版本，不新增业务代码。

## 1. README 功能介绍模板

```md
## 功能

- 首页推荐歌单
- 搜索歌曲
- 歌单详情
- 播放器控制
- 播放队列
- 排行榜
- 模拟登录
- 响应式布局

## 技术亮点

- 使用 React Router 管理页面路由
- 使用 Redux Toolkit 管理播放器和用户状态
- 使用 Axios 封装请求层
- 使用自定义 Hooks 复用异步请求、防抖、本地缓存逻辑
- 使用懒加载优化首屏资源
- 使用 Error Boundary 兜底渲染错误

## 项目难点

### 1. 播放器状态跨页面共享

解决方案：把当前歌曲、播放列表、播放状态放到 Redux 中，页面只负责派发播放动作。

### 2. 搜索请求竞态

解决方案：使用防抖减少请求，并在 effect 清理函数中标记旧请求结果失效。

### 3. 响应式布局

解决方案：优先使用 Grid 和 Flex 的自适应能力，再用媒体查询处理侧边栏和播放器布局。
```

## 2. 打版本标签

```bash
git checkout main
git pull
git tag v1.0.0
git push origin v1.0.0
```

## 3. 简历写法示例

```text
仿网易云音乐 Web 项目

使用 React、React Router、Redux Toolkit、Axios 和 Vite 实现音乐推荐、搜索、歌单详情、播放器、播放队列和响应式布局。项目中封装了请求层、自定义 Hooks、全局播放器状态和错误兜底逻辑，并使用 Git 分支工作流管理开发过程。
```

高阶知识：复盘不是流水账，要突出“问题、方案、结果”。这会让项目更像真实工程经历，而不是简单页面练习。


