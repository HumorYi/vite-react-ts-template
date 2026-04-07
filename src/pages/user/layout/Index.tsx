import { Link, Outlet, useLoaderData } from 'react-router'
import styles from './Index.module.scss'

export default function User() {
  const data = useLoaderData()

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <ul>
          <li>
            <Link to="/user">用户</Link>
          </li>
          <li>
            <Link to="/user/base">用户-基础</Link>
          </li>
          <li>
            <LinkPermission to="/user/advance">用户-高级</LinkPermission>
          </li>
        </ul>
      </aside>

      <main className={styles.main}>
        <h1>{data.message}</h1>

        <Outlet />
      </main>
    </div>
  )
}
