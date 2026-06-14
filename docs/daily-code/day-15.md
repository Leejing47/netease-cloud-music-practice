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

