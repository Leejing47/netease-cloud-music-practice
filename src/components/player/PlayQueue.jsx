import { Trash, Trash2, X } from "lucide-react"
import { useDispatch, useSelector } from "react-redux"
import { removeFromPlaylist } from "../../store/modules/playerSlice"
import './PlayQueue.css'

function PlayQueue({ open, onClose }) {
  const dispatch = useDispatch()
  const playlist = useSelector(state => state.player.playlist)
  const currentSong = useSelector(state => state.player.currentSong)

  if (!open) return null

  return (
    <div className="queue-mask">
      <aside className="queue-panel">
        <header>
          <strong>播放列表</strong>
          <button type="button" onClick={onClose}>
            <X size={18} />
          </button>
        </header>

        <div className="queue-list">
          {playlist.map(song => (
            <div className={song.id === current?.id ? 'queue-row active' : 'queue-row'} key={song.id}>
              <span>{song.name}</span>
              <button type="button" onClick={() => dispatch(removeFromPlaylist(song.id))}></button>
              <Trash2 size={16} />
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}

export default PlayQueue