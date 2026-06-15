import { useNavigate } from "react-router-dom"
import CoverCard from '../../components/common/CoverCard.jsx'
import StateView from "../../components/common/StateView.jsx"
import { getPersonalizedPlaylists } from '../../services/modules/home.js'
import { formatCount } from "../../utils/format.js"
import { useAsync } from "../../hooks/useAsync.js"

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
          {playlists.map(item => (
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