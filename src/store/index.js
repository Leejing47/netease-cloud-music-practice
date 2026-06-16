import { configureStore } from "@reduxjs/toolkit"
import playerReducer from './modules/playerSlice.js'
import userReducer from './modules/userSlice.js'

export const store = configureStore({
  reducer: {
    player: playerReducer,
    user: userReducer,
  },
})