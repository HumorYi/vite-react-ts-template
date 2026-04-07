import { lazy } from 'react'
import type { RouteObject } from 'react-router'

const routes: RouteObject[] = [
  {
    path: '/login',
    Component: lazy(() => import('@/pages/login/Index')),
    meta: { title: '登录' }
  }
]

export default routes
