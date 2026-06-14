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

