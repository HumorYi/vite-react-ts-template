import permissionRoutes from '@/router/routes/permission'
import { hasRoutePermission } from '@/utils/route'
import { Link } from 'react-router'

export default function Home() {
  return (
    <div>
      <p>home</p>

      <ul>
        {permissionRoutes
          .filter(route => hasRoutePermission(route.path || ''))
          .map(route => (
            <li key={route.path}>
              <Link to={route.path || ''}>{route.meta.menuName}</Link>
            </li>
          ))}
      </ul>
    </div>
  )
}
