import { useState } from "react"
import { useDispatch } from "react-redux"
import { login } from '../../store/modules/userSlice.js'
import './LoginModal.css'

function LoginModal({ open, onClose }) {
  const dispatch = useDispatch()
  const [nickname, setNickname] = useState('')

  if (!open) return null

  function handleSubmit(e) {
    e.preventDefault()
    dispatch(
      login({
        nickname,
        avatarUrl: `https://api.dicebear.com/8.x/initials/svg?seed=${nickname}`
      }),
    )
    onClose()
  }

  return (
    <div className="modal-mask">
      <form className="login-modal" onSubmit={handleSubmit}>
        <h2>模拟登录</h2>
        <input value={nickname} placeholder="输入昵称" onChange={e => setNickname(e.target.value)} />
        <button className="button" type="submit" disabled={!nickname.trim()}>
          登录
        </button>
      </form>
    </div>
  )
}

export default LoginModal