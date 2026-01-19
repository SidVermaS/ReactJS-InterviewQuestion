import { useCallback, useEffect, useRef, useState } from "react"
import { getTodos } from "@/apis"
import { Row } from './components'
import type { Todo } from "@/types"
import styles from './index.module.css'

export const InfiniteScrollList = () => {
  const observerRef = useRef<IntersectionObserver>(null)
  const loaderRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [page, setPage] = useState<number>(0);
  const [data, setData] = useState<Todo[]>([])

  const fetchData = async () => {
    if (isLoading) {
      return;
    }
    try {
      setIsLoading(true)
      const dataTemp = await getTodos({ page: page + 1 })

      if (dataTemp?.todos?.length) {
        setPage(prev => prev + 1)
        setData(prev => [...prev, ...dataTemp.todos])
      }
    } catch (_error) {
      // 
    } finally {
      setIsLoading(false)
    }

  }
  // useEffect(() => {
  //   fetchData()
  // }, [])

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !isLoading) {
        fetchData()
      }
    }, {
      threshold: 0.1
    });
    if (loaderRef.current) {
      observerRef.current.observe(loaderRef.current)
    }
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    }
  }, [fetchData])
  return <div className={styles.container}>
    {data.map((dataItem) => <Row key={dataItem.id} {...dataItem} />)}
    <div ref={loaderRef}>
      {isLoading && <div>Loading...</div>}
    </div>
  </div>
}
