# 第 11 天：播放列表和播放模式

## 1. 修改 `src/store/modules/playerSlice.js`

把 `playNext` 替换为：

```js
playNext(state) {
  if (!state.playlist.length || !state.currentSong) return

  const currentIndex = state.playlist.findIndex((song) => song.id === state.currentSong.id)

  if (state.mode === 'random') {
    const randomIndex = Math.floor(Math.random() * state.playlist.length)
    state.currentSong = state.playlist[randomIndex]
    state.playing = true
    return
  }

  if (state.mode === 'single') {
    state.playing = true
    return
  }

  const nextIndex = currentIndex >= state.playlist.length - 1 ? 0 : currentIndex + 1
  state.currentSong = state.playlist[nextIndex]
  state.playing = true
},
```

## 2. 新增 `src/components/player/PlayQueue.jsx`

```jsx
import { Trash2, X } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPlaylist } from '../../store/modules/playerSlice.js'
import './PlayQueue.css'

function PlayQueue({ open, onClose }) {
  const dispatch = useDispatch()
  const playlist = useSelector((state) => state.player.playlist)
  const currentSong = useSelector((state) => state.player.currentSong)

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
          {playlist.map((song) => (
            <div className={song.id === currentSong?.id ? 'queue-row active' : 'queue-row'} key={song.id}>
              <span>{song.name}</span>
              <button type="button" onClick={() => dispatch(removeFromPlaylist(song.id))}>
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}

export default PlayQueue
```

## 3. 新增 `src/components/player/PlayQueue.css`

```css
.queue-mask {
  position: fixed;
  inset: 0;
  z-index: 20;
  background: rgb(0 0 0 / 18%);
}

.queue-panel {
  position: absolute;
  right: 0;
  top: 0;
  width: 360px;
  height: 100%;
  padding: 18px;
  background: #ffffff;
  box-shadow: -10px 0 30px rgb(0 0 0 / 12%);
}

.queue-panel header,
.queue-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.queue-panel button,
.queue-row button {
  border: 0;
  background: transparent;
}

.queue-list {
  display: grid;
  gap: 6px;
  margin-top: 18px;
}

.queue-row {
  padding: 10px;
  border-radius: var(--radius-md);
}

.queue-row.active {
  background: #fff1f1;
  color: var(--color-primary);
}
```

## 4. 修改 `PlayerBar.jsx`

新增：

```jsx
import { ListMusic, Repeat, Repeat1, Shuffle } from 'lucide-react'
import { useState } from 'react'
import PlayQueue from './PlayQueue.jsx'
import { setMode } from '../../store/modules/playerSlice.js'
```

组件内：

```jsx
const [queueOpen, setQueueOpen] = useState(false)
const mode = useSelector((state) => state.player.mode)

const modeIcon = {
  sequence: <Repeat size={18} />,
  single: <Repeat1 size={18} />,
  random: <Shuffle size={18} />,
}

function toggleMode() {
  const nextMode = mode === 'sequence' ? 'single' : mode === 'single' ? 'random' : 'sequence'
  dispatch(setMode(nextMode))
}
```

在音量区域旁边加入：

```jsx
<button type="button" className="player-tool" onClick={toggleMode}>
  {modeIcon[mode]}
</button>
<button type="button" className="player-tool" onClick={() => setQueueOpen(true)}>
  <ListMusic size={18} />
</button>
<PlayQueue open={queueOpen} onClose={() => setQueueOpen(false)} />
```

## 5. Git 指令

```bash
git checkout -b feat/play-queue
git add .
git commit -m "feat: add play queue and modes"
git push -u origin feat/play-queue
```

高阶知识：播放模式是有限状态，真实项目里也可以用状态机思维来管理。

