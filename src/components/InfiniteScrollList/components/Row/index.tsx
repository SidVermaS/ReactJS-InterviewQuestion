import type { Todo } from '@/types'
import styles from './index.module.css'

export const Row = ({id,completed,todo,userId}:Todo) => {
  return (
    <div className={styles.container}>
        <div className=''>
            {id.toString()}. {todo}
        </div>
        <div className={styles.bottom}>
          <div>Completed: {String(completed)}</div>
          <div>Created By: {userId}</div>
        </div>
    </div>
  )
}