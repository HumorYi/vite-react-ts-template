import { useLogin } from '@/hooks/useLogin'
import { userStore } from '@/store/userStore'
import { Button } from 'antd'
import style from './Index.module.scss'

import TestSvg from '@/assets/icons/vite.svg'

export default function Login() {
  const { loginRedirect } = useLogin()
  const userState = userStore.getState()

  async function login() {
    const success = await userState.login('a', 'b')

    if (success) loginRedirect()
  }

  return (
    <div>
      <TestSvg
        width={20}
        height={20}
        fill="#00f"
        title="test svg to react component"
      />

      <Icon
        className={`${style.iconTest}`}
        name="user"
        size={100}
        title="用户中心"
      />

      <Button type="primary" onClick={() => login()}>
        登录
      </Button>
    </div>
  )
}
