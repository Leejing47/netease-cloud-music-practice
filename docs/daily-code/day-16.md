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

