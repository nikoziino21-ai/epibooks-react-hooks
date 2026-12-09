import { useEffect, useState } from 'react'
import { COMMENTS_URL, authHeaders } from '../config'

export const useComments = (asin) => {
  const [comments, setComments] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [errore, setErrore] = useState(null)
  const [version, setVersion] = useState(0)

  useEffect(() => {
    if (!asin) return
    const controller = new AbortController()

    const getComments = async () => {
      setIsLoading(true)
      setErrore(null)
      try {
        const response = await fetch(COMMENTS_URL + asin, {
          headers: authHeaders(),
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        setComments(await response.json())
      } catch (err) {
        if (err.name !== 'AbortError') setErrore(err.message)
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }
    getComments()

    return () => controller.abort()
  }, [asin, version])

  const reload = () => setVersion((v) => v + 1)

  const deleteComment = async (id) => {
    try {
      const response = await fetch(COMMENTS_URL + id, {
        method: 'DELETE',
        headers: authHeaders(),
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      reload()
    } catch (err) {
      setErrore(`eliminazione non riuscita (${err.message})`)
    }
  }

  return { comments, isLoading, errore, reload, deleteComment }
}
