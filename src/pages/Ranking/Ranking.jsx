import { useNavigate } from "react-router-dom"
import CoverCard from '../../components/common/CoverCard.jsx'
import StateView from '../../components/common/StateView.jsx'
import { useAsync } from '../../hooks/useAsync.js'
import { getToplist } from '../../services/modules/ranking.js'
import SkeletonGrid from "../../components/common/SkeletonGrid.jsx"

function Ranking() {
  const navigate = useNavigate()
  const { data, loading, error, retry } = useAsync(getToplist, [])
  const list = data?.list || []

  if (loading) return <SkeletonGrid count={12} />

  return (
    <section>
      <h1 className="page-title">排行榜</h1>

      <StateView loading={loading} error={error} empty={!list.length} onRetry={retry}>
        <div className="grid-list">
          {list.map(item => (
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