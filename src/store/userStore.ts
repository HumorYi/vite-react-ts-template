import { apiGetUser, apiLogin, apiLogout, apiSetUser } from '@/api/user'
import type { User } from '@/types/api/user'
import { resetRoutePermission, setRoutePermission } from '@/utils/route'
import { getToken, removeToken, setToken } from '@/utils/token'
import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'

interface UserState {
  user: User | null
  isLogin: () => boolean
  login: (username: string, password: string) => Promise<boolean>
  logout: () => Promise<boolean>
  getUser: () => Promise<boolean>
  setUser: (user: Partial<User>) => Promise<boolean>
  clear: () => void
}

export const userStore = create(
  immer<UserState>((set, get) => ({
    user: null,
    isLogin: () => Boolean(get().user),
    login: async (username: string, password: string) => {
      try {
        const res = await apiLogin({ username, password })

        const success = Boolean(res?.success)

        if (success) setToken(res.data.token)

        return success
      } catch (error) {
        console.log(error)
        return false
      }
    },
    logout: async () => {
      try {
        const res = await apiLogout()

        const success = Boolean(res?.success)

        if (success) get().clear()

        return success
      } catch (error) {
        console.log(error)
        return false
      }
    },
    getUser: async (force = false) => {
      const token = getToken()

      if (!token) return false

      if (!force && get().isLogin()) return true

      try {
        const res = await apiGetUser()

        const success = Boolean(res?.success)

        if (success) {
          set(state => {
            state.user = res.data
          })

          setRoutePermission(res.data.role)
        }

        return success
      } catch (error) {
        console.log(error)
        return false
      }
    },
    setUser: async (user: Partial<User>) => {
      try {
        const res = await apiSetUser(user)

        const success = Boolean(res?.success)

        if (success) {
          set(state => {
            state.user = { ...state.user, ...user } as User
          })
        }

        return success
      } catch (error) {
        console.log(error)
        return false
      }
    },
    clear: () => {
      removeToken()

      set(state => {
        state.user = null
      })

      resetRoutePermission()
    }
  }))
)
