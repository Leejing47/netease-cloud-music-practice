import { Play } from "lucide-react"
import './SongTable.css'
import { memo } from 'react'

function SongTable({ songs, onPlay }) {
  return (
    <div className="song-table">
      {songs.map((song, index) => (
        <div className="song-table__row" key={song.id}>
          <span className="song-table__index">{String(index + 1).padStart(2, '0')}</span>
          <button type="button" className="song-table__play" onClick={() => onPlay(song)}>
            <Play size={16} fill="currentColor" />
          </button>
          <strong>{song.name}</strong>
          <span>{song.ar?.map(artist => artist.name).join(' / ')}</span>
          <span>{song.al?.name}</span>
        </div>
      ))}
    </div>
  )
}

export default memo(SongTable)