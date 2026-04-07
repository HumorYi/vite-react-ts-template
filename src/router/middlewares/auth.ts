import { userStore } from '@/store/userStore'
import { getLoginPath } from '@/utils/route-react'
import { redirect, replace } from 'react-router'

export default async function authMiddleware() {
  const userState = userStore.getState()

  if (!userState.isLogin()) {
    const success = await userState.getUser()

    if (!success) throw redirect('/403')

    if (!userState.isLogin()) throw replace(getLoginPath())
  }
}
