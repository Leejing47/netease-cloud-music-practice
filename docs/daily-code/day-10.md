# 第 10 天：进度和音量

## 1. 修改 `src/utils/format.js`

追加：

```js
export function formatDuration(seconds = 0) {
  const safeSeconds = Number.isFinite(seconds) ? seconds : 0
  const minute = Math.floor(safeSeconds / 60)
  const second = Math.floor(safeSeconds % 60)
  return `${minute}:${String(second).padStart(2, '0')}`
}
```

## 2. 替换 `src/components/player/PlayerBar.jsx`

```jsx
import { useEffect, useRef, useState } from 'react'
import { Pause, Play, SkipBack, SkipForward, Volume2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { getSongUrl } from '../../services/modules/song.js'
import { playNext, playPrev, setPlaying } from '../../store/modules/playerSlice.js'
import { formatDuration } from '../../utils/format.js'
import './PlayerBar.css'

function PlayerBar() {
  const audioRef = useRef(null)
  const dispatch = useDispatch()
  const { currentSong, playing } = useSelector((state) => state.player)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)

  useEffect(() => {
    if (!currentSong) return

    async function loadSongUrl() {
      const res = await getSongUrl(currentSong.id)
      const url = res.data?.[0]?.url
      if (url && audioRef.current) {
        audioRef.current.src = url
        audioRef.current.volume = volume
        audioRef.current.play()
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

  function handleLoadedMetadata() {
    setDuration(audioRef.current.duration)
  }

  function handleProgressChange(event) {
    const nextTime = Number(event.target.value)
    audioRef.current.currentTime = nextTime
    setCurrentTime(nextTime)
  }

  function handleVolumeChange(event) {
    const nextVolume = Number(event.target.value)
    setVolume(nextVolume)
    audioRef.current.volume = nextVolume
  }

  return (
    <div className="player-bar">
      <audio
        ref={audioRef}
        onEnded={() => dispatch(playNext())}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
      />

      <div className="player-song">
        {currentSong ? (
          <>
            <strong>{currentSong.name}</strong>
            <span>{currentSong.ar?.map((artist) => artist.name).join(' / ')}</span>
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
    </div>
  )
}

export default PlayerBar
```

## 3. 追加 `src/components/player/PlayerBar.css`

```css
.player-center {
  display: grid;
  gap: 6px;
  justify-items: center;
}

.player-progress {
  display: grid;
  grid-template-columns: 42px 280px 42px;
  gap: 8px;
  align-items: center;
  color: var(--color-muted);
  font-size: 12px;
}

.player-progress input,
.player-volume input {
  width: 100%;
}

.player-volume {
  display: grid;
  grid-template-columns: 20px 120px;
  gap: 8px;
  align-items: center;
  justify-self: end;
}
```

## 4. Git 指令

```bash
git checkout -b feat/player-progress
git add .
git commit -m "feat: add player progress and volume"
git push -u origin feat/player-progress
```

高阶知识：进度条是 React 状态和 DOM 音频状态的协作，真实播放时间以 `audio.currentTime` 为准。

