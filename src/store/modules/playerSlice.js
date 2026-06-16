import { createSlice, current } from "@reduxjs/toolkit"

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

      if (!state.playlist.some(itme => itme.id === song.id)) {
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
      state.playlist = state.playlist.filter(song => song.id !== action.payload)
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

      const currentIndex = state.playlist.findIndex(song => song.id === state.currentSong.id)

      if (state.mode === 'random') {
        const randomIndex = Math.floor(Math.random() * state.playlist.length)
        state.currentSong = state.playlist[randomIndex]
        state.playing = true
        return
      }

      if(state.mode === 'single'){
        state.playing = true
        return 
      }
      
      const nextIndex = currentIndex >= state.playlist.length - 1 ? 0 : currentIndex + 1
      state.currentSong = state.playlist[nextIndex]
      state.playing = true
    },
    playPrev(state) {
      if (!state.playlist.length || !state.currentSong) return

      const currentIndex = state.playlist.findIndex(song => song.id === state.currentSong.id)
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