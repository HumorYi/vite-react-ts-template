import 'react-router'

import RouteMeta from '@/types/router'

// 扩展 React Router 的 RouteObject 类型，添加 meta 和 name 字段
declare module 'react-router' {
  interface NonIndexRouteObject {
    name?: string // 可选：路由名称
    meta?: RouteMeta // 核心：添加自定义 meta 字段
  }

  interface IndexRouteObject {
    name?: string
    meta?: RouteMeta
  }
}
