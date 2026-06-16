import { AppRoutes } from "./router/index.jsx"
import ErrorBoundary from "./components/common/ErrorBoundary.jsx"

function App() {
  return (
    <ErrorBoundary>
      <AppRoutes />
    </ErrorBoundary>
  )
}

export default App