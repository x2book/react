import { useEffect, useState } from 'react'

// 타자를 멈추면 실행할 코드를 바꿉니다.
export function useRunning(files) {
  const [running, setRunning] = useState(files)
  const isSame = JSON.stringify(files) === JSON.stringify(running)
  useEffect(() => {
    if (isSame) return undefined
    const timer = setTimeout(() => setRunning(files), 350)
    return () => clearTimeout(timer)
  }, [files, isSame])
  return running
}
