import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  profile: JSON.parse(localStorage.getItem('user-profile') || 'null')
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login(state, action) {
      state.profile = action.payload
      localStorage.setItem('user-profile', JSON.stringify(action.payload))
    },
    logout(state) {
      state.profile = null
      localStorage.removeItem('user-profile')
    },
  },
})

export const { login, logout } = userSlice.actions
export default userSlice.reducer