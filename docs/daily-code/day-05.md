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

