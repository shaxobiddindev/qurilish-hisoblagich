import { useNav } from '../context/NavContext'
import Home from '../pages/Home'
import DiagonalPage from '../pages/DiagonalPage'
import StoyashkaMenu from '../pages/StoyashkaMenu'
import StoyashkaRect from '../pages/StoyashkaRect'
import StoyashkaTri from '../pages/StoyashkaTri'
import StoyashkaCircle from '../pages/StoyashkaCircle'
import XonaPage from '../pages/XonaPage'

const SCREENS = {
  home:              Home,
  diagonal:          DiagonalPage,
  stoyashka:         StoyashkaMenu,
  'stoyashka-rect':  StoyashkaRect,
  'stoyashka-tri':   StoyashkaTri,
  'stoyashka-circle':StoyashkaCircle,
  xona:              XonaPage,
}

export default function Router() {
  const { stack } = useNav()

  return (
    <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
      {stack.map((entry, i) => {
        const Screen = SCREENS[entry.id]
        const isTop = i === stack.length - 1
        if (!Screen) return null
        return (
          <div
            key={`${entry.id}-${i}`}
            style={{
              position: 'absolute',
              inset: 0,
              transform: isTop ? 'translateX(0)' : 'translateX(-30%)',
              opacity: isTop ? 1 : 0,
              transition: 'transform 0.28s cubic-bezier(0.4,0,0.2,1), opacity 0.28s ease',
              pointerEvents: isTop ? 'auto' : 'none',
              willChange: 'transform, opacity',
              background: '#f2f2f7',
            }}
          >
            <Screen {...entry.props} />
          </div>
        )
      })}
    </div>
  )
}
