import { useEffect, useRef } from "react"
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { useDispatch, useSelector } from "react-redux"
import { getSongUrl } from "../../services/modules/song"
import { playNext, playPrev, setPlaying } from "../../store/modules/playerSlice"
import './PlayerBar.css'

function PlayerBar() {
  const audioRef = useRef(null)
  const dispatch = useDispatch()
  const { currentSong, playing } = useSelector(state => state.player)

  useEffect(() => {
    if (!currentSong) return

    async function loadSongUrl() {
      const res = await getSongUrl(currentSong.id)
      const url = res.data?.[0]?.url
      if (url && audioRef.current) {
        audioRef.current.src = url
        audioRef.current.play()
      }
    }
    loadSongUrl()
  }, [currentSong])

  useEffect(() => {
    if (!audioRef.current) return
    if (playing) audioRef.current.play()
    else audioRef.current.pause()
  }, [playing])

  function togglePlay() {
    dispatch(setPlaying(!playing))
  }

  return (
    <div className="player-bar">
      <audio ref={audioRef} onEnded={() => dispatch(playNext())} />

      <div className="player-song">
        {currentSong ? (
          <>
            <strong>{currentSong.name}</strong>
            <span>{currentSong.ar?.map(artist => artist.name).join(' / ')}</span>
          </>
        ) : (
          <span className="muted">请选择歌曲播放</span>
        )}
      </div>

      <div className="player-controls">
        <button type="button" onClick={() => dispatch(playPrev())}>
          <SkipBack size={20} />
        </button>
        <button type="button" className="player-play" onClick={togglePlay} disabled={!currentSong}>
          {playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
        </button>
        <button type="button" onClick={() => dispatch(playNext())}>
          <SkipForward size={20} />
        </button>
      </div>
    </div>
  )
}

export default PlayerBar