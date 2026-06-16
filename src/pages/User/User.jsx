import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import LoginModal from '../../components/common/LoginModal.jsx'
import { logout } from '../../store/modules/userSlice.js'
import './User.css'

function User() {
  const [loginOpen, setLoginOpen] = useState(false)
  const dispatch = useDispatch()
  const profile = useSelector(state => state.user.profile)


  return (
    <section>
      <h1 className="page-title">我的音乐</h1>

      {profile ? (
        <div className="user-card surface">
          <img src={profile.avatarUrl} alt={profile.nickname} />
          <div>
            <h2>{profile.nickname}</h2>
            <p className="muted"></p>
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