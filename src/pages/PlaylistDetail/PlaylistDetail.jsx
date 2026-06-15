import { useParams } from "react-router-dom"
import { useAsync } from "../../hooks/useAsync"
import { getPlaylistDetail } from '../../services/modules/playlist.js'
import StateView from "../../components/common/StateView"
import { formatCount } from "../../utils/format"
import { Play } from "lucide-react"
import SongTable from "../../components/music/SongTable"
import './PlaylistDetail.css'
import { useDispatch } from "react-redux"
import { playPlaylist, playSong } from "../../store/modules/playerSlice.js"

function PlaylistDetail() {
  const { id } = useParams()
  const { data, loading, error, retry } = useAsync(() => getPlaylistDetail(id), [id])
  const playlist = data?.playlist
  const songs = playlist?.tracks || []

  const dispatch = useDispatch()
  function handlePlay(song) {
    dispatch(playSong(song))
  }

  function handlePlayAll() {
    dispatch(playPlaylist(songs))
  }

  return (
    <StateView loading={loading} error={error} empty={!playlist} onRetry={retry}>
      {playlist ? (
        <section className="playlist-detail">
          <div className="playlist-hero">
            <img src={playlist.coverImgUrl} alt={playlist.name} />
            <div>
              <hi>{playlist.name}</hi>
              <p className="muted">{playlist.description || '暂无简介'}</p>
              <p className="muted">{formatCount(playlist.playCount)} 次播放</p>
              <button className="button" type="button" onClick={handlePlayAll}>
                <Play size={16} fill="currentColor" />
                播放全部
              </button>
            </div>
          </div>

          <SongTable songs={songs} onPlay={handlePlay} />
        </section>
      ) : null}
    </StateView>
  )
}

export default PlaylistDetail