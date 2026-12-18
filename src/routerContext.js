import { createContext, useContext } from 'react'

export const RouterContext = createContext({
  path: '/',
  hash: '',
  transitionKey: 0,
  navigate: () => {},
})

export function useRouter() {
  return useContext(RouterContext)
}
