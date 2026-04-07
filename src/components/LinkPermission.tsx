import { hasRoutePermission } from '@/utils/route'
import { Link, type LinkProps } from 'react-router'

export default function LinkPermission({ to, children }: LinkProps) {
  if (hasRoutePermission(to as string)) return <Link to={to}>{children}</Link>
}
