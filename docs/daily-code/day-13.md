# 第 13 天：登录和用户页

## 1. 新增 `src/store/modules/userSlice.js`

```js
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  profile: JSON.parse(localStorage.getItem('user-profile') || 'null'),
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
```

## 2. 修改 `src/store/index.js`

```js
import { configureStore } from '@reduxjs/toolkit'
import playerReducer from './modules/playerSlice.js'
import userReducer from './modules/userSlice.js'

export const store = configureStore({
  reducer: {
    player: playerReducer,
    user: userReducer,
  },
})
```

## 3. 新增 `src/components/common/LoginModal.jsx`

```jsx
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { login } from '../../store/modules/userSlice.js'
import './LoginModal.css'

function LoginModal({ open, onClose }) {
  const dispatch = useDispatch()
  const [nickname, setNickname] = useState('')

  if (!open) return null

  function handleSubmit(event) {
    event.preventDefault()
    dispatch(
      login({
        nickname,
        avatarUrl: `https://api.dicebear.com/8.x/initials/svg?seed=${nickname}`,
      }),
    )
    onClose()
  }

  return (
    <div className="modal-mask">
      <form className="login-modal" onSubmit={handleSubmit}>
        <h2>模拟登录</h2>
        <input value={nickname} placeholder="输入昵称" onChange={(event) => setNickname(event.target.value)} />
        <button className="button" type="submit" disabled={!nickname.trim()}>
          登录
        </button>
      </form>
    </div>
  )
}

export default LoginModal
```

## 4. 新增 `src/components/common/LoginModal.css`

```css
.modal-mask {
  position: fixed;
  inset: 0;
  z-index: 30;
  display: grid;
  place-items: center;
  background: rgb(0 0 0 / 25%);
}

.login-modal {
  display: grid;
  gap: 16px;
  width: min(360px, calc(100vw - 32px));
  padding: 24px;
  border-radius: var(--radius-md);
  background: #ffffff;
}

.login-modal input {
  height: 40px;
  padding: 0 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}
```

## 5. 替换 `src/pages/User/User.jsx`

```jsx
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import LoginModal from '../../components/common/LoginModal.jsx'
import { logout } from '../../store/modules/userSlice.js'
import './User.css'

function User() {
  const [loginOpen, setLoginOpen] = useState(false)
  const dispatch = useDispatch()
  const profile = useSelector((state) => state.user.profile)

  return (
    <section>
      <h1 className="page-title">我的音乐</h1>

      {profile ? (
        <div className="user-card surface">
          <img src={profile.avatarUrl} alt={profile.nickname} />
          <div>
            <h2>{profile.nickname}</h2>
            <p className="muted">这里后续可以展示收藏歌单、播放历史和喜欢的音乐。</p>
            <button className="button" type="button" onClick={() => dispatch(logout())}>
              退出登录
            </button>
          </div>
        </div>
      ) : (
        <button className="button" type="button" onClick={() => setLoginOpen(true)}>
          登录
        </button>
      )}

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </section>
  )
}

export default User
```

## 6. 新增 `src/pages/User/User.css`

```css
.user-card {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr);
  gap: 20px;
  align-items: center;
  padding: 20px;
}

.user-card img {
  width: 96px;
  height: 96px;
  border-radius: 50%;
}
```

## 7. Git 指令

```bash
git checkout -b feat/auth-user
git add .
git commit -m "feat: add mock auth and user page"
git push -u origin feat/auth-user
```

高阶知识：这里用的是模拟登录，真实项目不要把敏感 token 明文随便存储，至少要考虑有效期、刷新和退出清理。

