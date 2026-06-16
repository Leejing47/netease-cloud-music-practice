import { useEffect, useRef, useState } from "react"
import { Pause, Play, SkipBack, SkipForward, Volume2, ListMusic, Repeat, Repeat1, Shuffle } from 'lucide-react'
import { useDispatch, useSelector } from "react-redux"
import { getSongUrl } from "../../services/modules/song"
import { playNext, playPrev, setPlaying, setMode } from "../../store/modules/playerSlice"
import './PlayerBar.css'
import { formatDuration } from "../../utils/format"
import PlayQueue from "./PlayQueue"

function PlayerBar() {
  const audioRef = useRef(null)
  const dispatch = useDispatch()
  const { currentSong, playing } = useSelector(state => state.player)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [queueOpen, setQueueOpen] = useState(false)
  const mode = useSelector(state => state.player.mode)

  useEffect(() => {
    if (!currentSong) return

    async function loadSongUrl() {
      try {
        const res = await getSongUrl(currentSong.id)
        const url = res.data?.[0]?.url
        if (url && audioRef.current) {
          audioRef.current.src = url
          audioRef.current.volume = volume
          audioRef.current.play()
        }
      } catch (error) {
        {
          console.log(error)
          dispatch(setPlaying(false))
        }
      }
    }
    loadSongUrl()
  }, [currentSong, volume])

  useEffect(() => {
    if (!audioRef.current) return
    if (playing) audioRef.current.play()
    else audioRef.current.pause()
  }, [playing])

  function handleTimeUpdate() {
    setCurrentTime(audioRef.current.currentTime)
  }

  function handleLoadedMetadate() {
    setDuration(audioRef.current.duration)
  }

  function handleProgressChange(e) {
    const nextTime = Number(e.target.value)
    audioRef.current.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  function handleVolumeChange(e) {
    const nextVolume = Number(e.target.value)
    setVolume(nextVolume)
    audioRef.current.volume = nextVolume
  }

  const modeIcon = {
    sequence: <Repeat size={18} />,
    single: <Repeat1 size={18} />,
    random: <Shuffle size={18} />
  }

  function toggleMode() {
    const nextMode = mode === 'sequence' ? 'single' : mode === 'single' ? 'random' : 'sequence'
    dispatch(setMode(nextMode))
  }

  return (
    <div className="player-bar">
      <audio
        ref={audioRef}
        onEnded={() => dispatch(playNext())}
        onLoadedMetadata={handleLoadedMetadate}
        onTimeUpdate={handleTimeUpdate}
      />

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

      <div className="player-center">
        <div className="player-controls">
          <button type="button" onClick={() => dispatch(playPrev())}>
            <SkipBack size={20} />
          </button>
          <button type="button" className="player-play" onClick={() => dispatch(setPlaying(!playing))} disabled={!currentSong}>
            {playing ? <Pause size={22} fill="currentColor" /> : <Play size={22} fill="currentColor" />}
          </button>
          <button type="button" onClick={() => dispatch(playNext())}>
            <SkipForward size={20} />
          </button>
        </div>

        <div className="player-progress">
          <span>{formatDuration(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleProgressChange}
          />
          <span>{formatDuration(duration)}</span>
        </div>
      </div>

      <label className="player-volume">
        <Volume2 size={18} />
        <input min="0" max="1" step="0.01" type="range" value={volume} onChange={handleVolumeChange} />
      </label>

      <button type="button" className="player-tool" onClick={toggleMode}>
        {modeIcon[mode]}
      </button>
      <button type="button" className="player-tool" onClick={() => setQueueOpen(true)}>
        <ListMusic size={18} />
      </button>
      <PlayQueue open={queueOpen} onClose={() => setQueueOpen(false)} />
    </div>
  )
}

export default PlayerBar