import { Link, Outlet, useLoaderData } from 'react-router'
import styles from './Index.module.scss'

export default function Settings() {
  const data = useLoaderData()

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <ul>
          <li>
            <Link to="/settings">设置</Link>
          </li>
          <li>
            <Link to="/settings/base">设置-基础</Link>
          </li>
          <li>
            <Link to="/settings/advance">设置-高级</Link>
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
