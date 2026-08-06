import { useEffect } from 'react'

export default function Toast({ message, type = 'ok', onDone }) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(onDone, 2600)
    return () => clearTimeout(t)
  }, [message, onDone])

  if (!message) return null
  return <div className={`toast ${type}`}>{message}</div>
}
