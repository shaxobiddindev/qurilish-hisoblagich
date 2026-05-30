export default function DiagonalSVG({ w, h, d }) {
  const pad = 36, W = 280, H = 160
  const ww = Math.max(w || 5, 0.01)
  const hh = Math.max(h || 3, 0.01)
  const sc = Math.min((W - pad * 2) / ww, (H - pad * 2) / hh)
  const rw = ww * sc, rh = hh * sc
  const rx = (W - rw) / 2, ry = (H - rh) / 2
  const angle = -Math.atan2(hh, ww) * 180 / Math.PI

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <rect x={rx} y={ry} width={rw} height={rh} fill="#e6faf6" stroke="#0cad80" strokeWidth="2" rx="3"/>
      <line x1={rx} y1={ry+rh} x2={rx+rw} y2={ry} stroke="#0cad80" strokeWidth="2.5" strokeDasharray="6 3"/>
      <text x={rx+rw/2} y={ry-9} fill="#8e8e93" fontSize="11" textAnchor="middle" fontFamily="Nunito,sans-serif" fontWeight="600">
        эн{w ? `=${w}м` : ''}
      </text>
      <text
        x={rx-9} y={ry+rh/2}
        fill="#8e8e93" fontSize="11" textAnchor="middle"
        fontFamily="Nunito,sans-serif" fontWeight="600"
        transform={`rotate(-90,${rx-9},${ry+rh/2})`}
      >
        бўй{h ? `=${h}м` : ''}
      </text>
      {d > 0 && (
        <text
          x={rx+rw/2} y={ry+rh/2}
          dy="-10"
          fill="#0cad80" fontSize="13" fontWeight="800"
          textAnchor="middle" fontFamily="Nunito,sans-serif"
          transform={`rotate(${angle},${rx+rw/2},${ry+rh/2})`}
        >
          d ≈ {d}м
        </text>
      )}
      {!d && (
        <text x={rx+rw/2} y={ry+rh/2+5} fill="#0cad8066" fontSize="12"
          textAnchor="middle" fontFamily="Nunito,sans-serif" fontWeight="700">
          d = ?
        </text>
      )}
    </svg>
  )
}
