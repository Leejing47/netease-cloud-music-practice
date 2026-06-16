import { Component } from "react"

class ErrorBoundary extends Component {
  state = {
    hasError: false,
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.log('页面渲染错误', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="state-view">
          <p>页面出现错误，请刷新后尝试。</p>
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