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