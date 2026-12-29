import { useEffect, useState } from 'react'

const read = () => window.location.hash.slice(1)

export function useHash() {
  const [hash, setHash] = useState(read)
  useEffect(() => {
    const onChange = () => {
      setHash(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}
