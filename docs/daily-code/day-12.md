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

