export default function RectSVG({ a, b, color = '#4f8ef7', labelA = 'эн (a)', labelB = 'бўй (b)' }) {
  const pad = 36, W = 280, H = 160
  const ww = Math.max(a || 5, 0.01)
  const hh = Math.max(b || 3, 0.01)
  const sc = Math.min((W - pad * 2) / ww, (H - pad * 2) / hh)
  const rw = ww * sc, rh = hh * sc
  const rx = (W - rw) / 2, ry = (H - rh) / 2

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <rect x={rx} y={ry} width={rw} height={rh} fill={color + '18'} stroke={color} strokeWidth="2" rx="3"/>
      <text x={rx+rw/2} y={ry-9} fill="#8e8e93" fontSize="11" textAnchor="middle"
        fontFamily="Nunito,sans-serif" fontWeight="600">
        {labelA}{a ? `=${a}м` : ''}
      </text>
      <text x={rx-10} y={ry+rh/2} fill="#8e8e93" fontSize="11" textAnchor="middle"
        fontFamily="Nunito,sans-serif" fontWeight="600"
        transform={`rotate(-90,${rx-10},${ry+rh/2})`}>
        {labelB}{b ? `=${b}м` : ''}
      </text>
    </svg>
  )
}
