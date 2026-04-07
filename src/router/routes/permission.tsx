/**
 * 权限路由
 * 把所有权限路由添加到路由表中，通过权限字段来控制访问
 * 以免登入登出，添加移除路由
 * 把属于前端相关字段留在路由表中，后端只存储对应标识字段，例如：路由名称 或 路径
 */

import { UserRole } from '@/config/user'
import { resetRoutePermission } from '@/utils/route'
import { lazy } from 'react'
import type { RouteObject } from 'react-router'
import permissionMiddleware from '../middlewares/permission'

const routes: RouteObject[] = [
  {
    path: '/settings',
    meta: { menuName: '设置' },
    lazy: async () => {
      const [Component, loader] = await Promise.all([
        import('@/pages/settings/layout/Index'),
        import('@/pages/settings/layout/loader')
      ])

      return { Component: Component.default, loader: loader.default }
    },
    children: [
      {
        index: true,
        Component: lazy(() => import('@/pages/settings/index/Index'))
      },
      {
        path: 'base',
        Component: lazy(() => import('@/pages/settings/base/Index')),
        meta: { menuName: '基础设置' }
      },
      {
        path: 'advance',
        Component: lazy(() => import('@/pages/settings/advance/Index')),
        meta: { menuName: '高级设置' }
      }
    ]
  },
  {
    path: '/user',
    meta: { menuName: '用户' },
    lazy: async () => {
      const [Component, loader] = await Promise.all([
        import('@/pages/user/layout/Index'),
        import('@/pages/user/layout/loader')
      ])

      return { Component: Component.default, loader: loader.default }
    },
    children: [
      {
        index: true,
        Component: lazy(() => import('@/pages/user/index/Index'))
      },
      {
        path: 'base',
        Component: lazy(() => import('@/pages/user/base/Index')),
        meta: { menuName: '基础用户' }
      },
      {
        path: 'advance',
        Component: lazy(() => import('@/pages/user/advance/Index')),
        meta: { menuName: '高级用户', roles: [UserRole.ADMIN] }
      }
    ]
  }
].map((route: RouteObject) => ({
  ...route,
  middleware: [permissionMiddleware, ...(route.middleware || [])]
}))

resetRoutePermission(routes)

export default routes
