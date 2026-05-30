import { NavProvider } from './context/NavContext'
import Router from './components/Router'

export default function App() {
  return (
    <NavProvider>
      <div style={{
        maxWidth: 480,
        margin: '0 auto',
        height: '100vh',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: '0 0 40px rgba(0,0,0,0.08)',
      }}>
        <Router />
      </div>
    </NavProvider>
  )
}
