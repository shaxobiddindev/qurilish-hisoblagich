import { createContext, useContext, useState, useCallback } from 'react'

const NavContext = createContext(null)

export function NavProvider({ children }) {
  const [stack, setStack] = useState([{ id: 'home', props: {} }])

  const push = useCallback((id, props = {}) => {
    setStack(s => [...s, { id, props }])
  }, [])

  const pop = useCallback(() => {
    setStack(s => s.length > 1 ? s.slice(0, -1) : s)
  }, [])

  const current = stack[stack.length - 1]
  const canGoBack = stack.length > 1

  return (
    <NavContext.Provider value={{ current, push, pop, canGoBack, stack }}>
      {children}
    </NavContext.Provider>
  )
}

export function useNav() {
  return useContext(NavContext)
}
