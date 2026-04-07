import { getRouteMeta } from '@/utils/route-react'
import { useMatches } from 'react-router'

// 获取当前路由的 meta 信息
export function useRouteMeta() {
  const matches = useMatches()
  const currentMatch = matches.at(-1)

  return currentMatch ? getRouteMeta(currentMatch.pathname) : {}
}
