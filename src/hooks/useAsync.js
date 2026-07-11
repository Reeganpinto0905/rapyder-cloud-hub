import { useEffect, useState } from 'react'

export function useAsync(asyncFn, dependencies = []) {
  const [state, setState] = useState({ loading: true, error: null, data: null })

  useEffect(() => {
    let mounted = true
    setState({ loading: true, error: null, data: null })

    asyncFn()
      .then((data) => {
        if (!mounted) return
        setState({ loading: false, error: null, data })
      })
      .catch((error) => {
        if (!mounted) return
        setState({ loading: false, error, data: null })
      })

    return () => {
      mounted = false
    }
  }, dependencies)

  return state
}
