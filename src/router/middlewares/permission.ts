import { getRouteMeta } from '@/utils/route-react'
import { redirect } from 'react-router'

export default async function permissionMiddleware({ unstable_pattern }: any) {
  const meta = getRouteMeta(unstable_pattern)

  if (meta.permission === false) throw redirect('/403')
}
