import { useRouteMeta } from '@/hooks/useRouteMeta'
import { getErrorPageImageUrl } from '@/utils/resource'
import { useNavigate } from 'react-router'
import styles from './Index.module.scss'

export default function Error() {
  const navigate = useNavigate()
  const { code, tip, btn } = useRouteMeta()

  const toHome = () => navigate('/')

  return (
    <div className={styles.root}>
      <img src={getErrorPageImageUrl(code)} className={styles.img} alt={code} />

      <div className={styles.detail}>
        <h2>{code}</h2>

        <h4>{tip}</h4>

        <button onClick={toHome}>{btn}</button>
      </div>
    </div>
  )
}
