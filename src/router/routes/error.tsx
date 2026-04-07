import { lazy } from 'react'
import { redirect, type RouteObject } from 'react-router'

const Error = lazy(() => import(`@/pages/error/Index.tsx`))

const routes: RouteObject[] = [
  ...[
    { code: 403, tip: '抱歉，您无权访问该页面~🙅‍♂️🙅‍♀️', btn: '返回首页' },
    { code: 404, tip: '抱歉，您访问的页面不存在~🤷‍♂️🤷‍♀️', btn: '返回首页' },
    { code: 500, tip: '抱歉，登录超时，您的网络不见了~🤦‍♂️🤦‍♀️', btn: '重新登录' }
  ].map(route => ({
    path: `/${route.code}`,
    // 定制 UI
    // Component: lazy(() => import(`@/pages/error/${route.code}.tsx`)),
    // 一套 UI
    Component: Error,
    meta: { ...route, title: `${route.code} 页面` }
  })),
  // 解决刷新页面，路由警告
  { path: '*', middleware: [() => redirect('/404')] }
]

export default routes
