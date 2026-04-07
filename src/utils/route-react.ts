import allRoutes from '@/router/routes'
import qs from 'qs'

// 检测是否有 重地址 路由，抛出异常提示
export function detectRepeatRouteReact(routes: Record<string, any>[]) {
  const paths: string[] = []

  function recursiveRoutes(
    routes: Record<string, any>[],
    parentPath: string = ''
  ) {
    for (const route of routes) {
      const routePath = getRoutePath(route, parentPath)

      if (route.path) {
        if (paths.includes(routePath)) {
          console.error(route)
          throw new Error('有重复路由地址')
        }

        paths.push(routePath)
      }

      if (route.children?.length) recursiveRoutes(route.children, routePath)
    }
  }

  recursiveRoutes(routes)
}

export function hasRoutePermissionReact(path: string): boolean {
  return getRouteMeta(path).permission === true
}

export function getRouteFullPath() {
  return location.pathname + location.search
}

export function routePathToRedirect() {
  return qs.stringify({ redirect: getRouteFullPath() })
}

export function getLoginPath() {
  return `/login?${routePathToRedirect()}`
}

export function getRoutePath(
  route: Record<string, any>,
  parentPath: string = ''
) {
  return (
    parentPath + (route.path?.startsWith('/') ? '' : '/') + (route.path ?? '')
  )
}

export function getRouteMeta(
  path: string,
  routes: Record<string, any>[] = allRoutes,
  parentPath: string = ''
): Record<string, any> {
  for (const route of routes) {
    const routePath = getRoutePath(route, parentPath)

    if (routePath === path) return route.meta

    if (route.children?.length) {
      const result = getRouteMeta(path, route.children, routePath)

      if (Object.keys(result).length) return result
    }
  }

  return {}
}
