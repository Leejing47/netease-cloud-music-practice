# 第 9 天：底部播放器

## 1. 新增 `src/components/player/PlayerBar.jsx`

```jsx
import { useEffect, useRef } from 'react'
import { Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { getSongUrl } from '../../services/modules/song.js'
import { playNext, playPrev, setPlaying } from '../../store/modules/playerSlice.js'
import './PlayerBar.css'

function PlayerBar() {
  const audioRef = useRef(null)
  const dispatch = useDispatch()
  const { currentSong, playing } = useSelector((state) => state.player)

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
            <span>{currentSong.ar?.map((artist) => artist.name).join(' / ')}</span>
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
```

## 2. 新增 `src/components/player/PlayerBar.css`

```css
.player-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 18px;
  align-items: center;
  width: 100%;
}

.player-song {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.player-song span,
.player-song strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.player-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.player-controls button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 0;
  border-radius: 50%;
  background: #f3f4f6;
  color: #1f2329;
}

.player-controls .player-play {
  width: 42px;
  height: 42px;
  background: var(--color-primary);
  color: #ffffff;
}
```

## 3. 修改 `src/layouts/MainLayout.jsx`

```jsx
import PlayerBar from '../components/player/PlayerBar.jsx'
```

把底部占位替换成：

```jsx
<footer className="player-placeholder">
  <PlayerBar />
</footer>
```

## 4. Git 指令

```bash
git checkout -b feat/player-bar
git add .
git commit -m "feat: add bottom player bar"
git push -u origin feat/player-bar
```

高阶知识：浏览器限制自动播放，所以必须由用户点击歌曲触发音频播放流程，否则 `audio.play()` 可能被拒绝。

