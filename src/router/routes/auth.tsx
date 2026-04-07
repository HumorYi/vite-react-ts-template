import { lazy } from 'react'
import { type RouteObject } from 'react-router'
import authMiddleware from '../middlewares/auth'

import permission from './permission'

const routes: RouteObject[] = [
  {
    path: '/',
    meta: { title: '首页' },
    Component: lazy(() => import('@/pages/home/Index'))
  },
  ...permission
].map((route: RouteObject) => ({
  ...route,
  middleware: [authMiddleware, ...(route.middleware || [])]
}))

export default routes
