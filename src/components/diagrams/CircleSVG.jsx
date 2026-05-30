export default function CircleSVG({ d, color = '#4f8ef7' }) {
  const W = 280, H = 160, cx = W / 2, cy = H / 2, r = 60

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <circle cx={cx} cy={cy} r={r} fill={color + '18'} stroke={color} strokeWidth="2"/>
      <line x1={cx} y1={cy} x2={cx+r} y2={cy} stroke={color} strokeWidth="1.8" strokeDasharray="4 3"/>
      <circle cx={cx} cy={cy} r="4" fill={color}/>
      <text x={cx+r/2} y={cy-10} fill="#8e8e93" fontSize="11" textAnchor="middle"
        fontFamily="Nunito,sans-serif" fontWeight="600">
        r{d ? `=${(d/2).toFixed(2)}м` : ''}
      </text>
      <text x={cx} y={cy+18} fill={color} fontSize="12" fontWeight="800"
        textAnchor="middle" fontFamily="Nunito,sans-serif">
        D{d ? `=${d}м` : ' = диаметр'}
      </text>
    </svg>
  )
}
