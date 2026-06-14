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

