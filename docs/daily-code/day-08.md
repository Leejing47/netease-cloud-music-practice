# 第 8 天：播放器全局状态

## 1. 修改 `src/main.jsx`

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { store } from './store/index.js'
import './styles/variables.css'
import './styles/reset.css'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)
```

## 2. 新增 `src/store/index.js`

```js
import { configureStore } from '@reduxjs/toolkit'
import playerReducer from './modules/playerSlice.js'

export const store = configureStore({
  reducer: {
    player: playerReducer,
  },
})
```

## 3. 新增 `src/store/modules/playerSlice.js`

```js
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentSong: null,
  playlist: [],
  playing: false,
  mode: 'sequence',
}

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    playSong(state, action) {
      const song = action.payload
      state.currentSong = song
      state.playing = true

      if (!state.playlist.some((item) => item.id === song.id)) {
        state.playlist.push(song)
      }
    },
    playPlaylist(state, action) {
      const songs = action.payload
      state.playlist = songs
      state.currentSong = songs[0] || null
      state.playing = Boolean(songs[0])
    },
    setPlaying(state, action) {
      state.playing = action.payload
    },
    setMode(state, action) {
      state.mode = action.payload
    },
    removeFromPlaylist(state, action) {
      state.playlist = state.playlist.filter((song) => song.id !== action.payload)
      if (state.currentSong?.id === action.payload) {
        state.currentSong = state.playlist[0] || null
      }
    },
    clearPlaylist(state) {
      state.playlist = []
      state.currentSong = null
      state.playing = false
    },
    playNext(state) {
      if (!state.playlist.length || !state.currentSong) return

      const currentIndex = state.playlist.findIndex((song) => song.id === state.currentSong.id)
      const nextIndex = currentIndex >= state.playlist.length - 1 ? 0 : currentIndex + 1
      state.currentSong = state.playlist[nextIndex]
      state.playing = true
    },
    playPrev(state) {
      if (!state.playlist.length || !state.currentSong) return

      const currentIndex = state.playlist.findIndex((song) => song.id === state.currentSong.id)
      const prevIndex = currentIndex <= 0 ? state.playlist.length - 1 : currentIndex - 1
      state.currentSong = state.playlist[prevIndex]
      state.playing = true
    },
  },
})

export const {
  playSong,
  playPlaylist,
  setPlaying,
  setMode,
  removeFromPlaylist,
  clearPlaylist,
  playNext,
  playPrev,
} = playerSlice.actions

export default playerSlice.reducer
```

## 4. 修改 `src/pages/PlaylistDetail/PlaylistDetail.jsx`

把 `handlePlay` 改成：

```jsx
import { useDispatch } from 'react-redux'
import { playPlaylist, playSong } from '../../store/modules/playerSlice.js'
```

组件内加入：

```jsx
const dispatch = useDispatch()

function handlePlay(song) {
  dispatch(playSong(song))
}

function handlePlayAll() {
  dispatch(playPlaylist(songs))
}
```

播放全部按钮改成：

```jsx
<button className="button" type="button" onClick={handlePlayAll}>
  <Play size={16} fill="currentColor" />
  播放全部
</button>
```

## 5. Git 指令

```bash
git checkout -b feat/player-store
git add .
git commit -m "feat: add player store"
git push -u origin feat/player-store
```

高阶知识：Redux Toolkit 里可以直接写 `state.playing = true`，底层由 Immer 转成不可变更新。

