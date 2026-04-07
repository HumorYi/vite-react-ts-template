import { userStore } from '@/store/userStore'
import { useLocation, useNavigate } from 'react-router'

export default function SettingsBase() {
  const navigate = useNavigate()
  const location = useLocation()
  const userState = userStore.getState()

  async function logout() {
    await userState.logout()

    if (location.pathname !== '/') navigate('/')
  }

  return (
    <div>
      <p>SettingsIndex</p>
      <div>
        <button onClick={logout}>退出</button>
      </div>
    </div>
  )
}
