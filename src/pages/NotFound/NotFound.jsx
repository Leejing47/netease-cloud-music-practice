import { Link } from "react-router-dom"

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