declare const __DEV__: boolean
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'

const container = document.getElementById('root')!
if (__DEV__) {
  createRoot(container).render(<App />)
} else {
  hydrateRoot(container, <App />)
}
document.documentElement.classList.add('interactive')
