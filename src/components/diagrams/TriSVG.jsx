export default function TriSVG({ a, b, c, color = '#4f8ef7' }) {
  const W = 280, H = 160
  const sa = a || 5, sb = b || 4, sc = c || 3

  // Kosinus teoremasi yordamida burchakni topish
  // cos(C) = (a² + b² - c²) / (2ab), C - a va b tomonlari orasidagi burchak
  const cosC = (sa * sa + sb * sb - sc * sc) / (2 * sa * sb)
  const clampedCos = Math.max(-0.99, Math.min(0.99, cosC))
  const sinC = Math.sqrt(1 - clampedCos * clampedCos)

  // Uchburchak nuqtalari (P1 = kelib chiqish, P2 = x o'qi bo'ylab, P3 = yuqorida)
  const p1 = [0, 0]
  const p2 = [sa, 0]
  const p3 = [sb * clampedCos, -sb * sinC]

  // Masshtablash
  const minX = Math.min(p1[0], p2[0], p3[0])
  const maxX = Math.max(p1[0], p2[0], p3[0])
  const minY = Math.min(p1[1], p2[1], p3[1])
  const maxY = Math.max(p1[1], p2[1], p3[1])
  const tw = maxX - minX || 1
  const th = maxY - minY || 1
  const scale = Math.min((W - 70) / tw, (H - 50) / th)

  const transform = ([x, y]) => [
    (x - minX) * scale + (W - tw * scale) / 2,
    (y - minY) * scale + (H - th * scale) / 2
  ]

  const [x1, y1] = transform(p1)
  const [x2, y2] = transform(p2)
  const [x3, y3] = transform(p3)

  // Tomon o'rtasiga label joylash
  const labelOffset = 14
  const midA = { x: (x1 + x2) / 2, y: (y1 + y2) / 2 + labelOffset }
  const midB = { x: (x1 + x3) / 2 - labelOffset, y: (y1 + y3) / 2 }
  const midC = { x: (x2 + x3) / 2 + labelOffset, y: (y2 + y3) / 2 }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <polygon points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`}
        fill={color + '18'} stroke={color} strokeWidth="2" strokeLinejoin="round"/>
      {/* a — pastki tomon */}
      <text x={midA.x} y={midA.y} fill="#8e8e93" fontSize="11" textAnchor="middle"
        fontFamily="Nunito,sans-serif" fontWeight="600">
        {a ? `a=${a}м` : 'a'}
      </text>
      {/* b — chap tomon */}
      <text x={midB.x} y={midB.y} fill="#8e8e93" fontSize="11" textAnchor="middle"
        fontFamily="Nunito,sans-serif" fontWeight="600">
        {b ? `b=${b}м` : 'b'}
      </text>
      {/* c — o'ng tomon */}
      <text x={midC.x} y={midC.y} fill="#8e8e93" fontSize="11" textAnchor="middle"
        fontFamily="Nunito,sans-serif" fontWeight="600">
        {c ? `c=${c}м` : 'c'}
      </text>
    </svg>
  )
}

