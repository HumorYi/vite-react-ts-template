import { getRouteMeta } from '@/utils/route-react'

export default async function titleMiddleware({ unstable_pattern }: any) {
  const meta = getRouteMeta(unstable_pattern)

  document.title = meta.title ?? import.meta.env.VITE_APP_TITLE
}
