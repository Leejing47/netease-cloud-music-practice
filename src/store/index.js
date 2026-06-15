import { configureStore } from "@reduxjs/toolkit"
import playerReducer from './modules/playerSlice.js'

export const store = configureStore({
  reducer: {
    player: playerReducer
  },
})