export default function RoomSVG({ a, b, H }) {
  const W = 280, Hv = 160
  const off = 30 // isometric offset

  // Front face
  const fw = 160, fh = 100
  const fx = (W - fw - off) / 2, fy = (Hv - fh) / 2 + off / 2

  return (
    <svg viewBox={`0 0 ${W} ${Hv}`} width="100%" style={{ display: 'block' }}>
      {/* Front face */}
      <polygon
        points={`${fx},${fy+fh} ${fx+fw},${fy+fh} ${fx+fw},${fy} ${fx},${fy}`}
        fill="#fff4e6" stroke="#f5a623" strokeWidth="1.8"/>
      {/* Top face */}
      <polygon
        points={`${fx},${fy} ${fx+fw},${fy} ${fx+fw+off},${fy-off} ${fx+off},${fy-off}`}
        fill="#ffe8c0" stroke="#f5a623" strokeWidth="1.8"/>
      {/* Right face */}
      <polygon
        points={`${fx+fw},${fy+fh} ${fx+fw+off},${fy+fh-off} ${fx+fw+off},${fy-off} ${fx+fw},${fy}`}
        fill="#ffd49a" stroke="#f5a623" strokeWidth="1.8"/>
      {/* Labels */}
      <text x={fx+fw/2} y={fy+fh+14} fill="#8e8e93" fontSize="11" textAnchor="middle"
        fontFamily="Nunito,sans-serif" fontWeight="600">
        {a ? `а=${a}м` : 'а — узунлик'}
      </text>
      <text x={fx+fw+off/2+14} y={fy+fh/2+off/4} fill="#8e8e93" fontSize="11" textAnchor="middle"
        fontFamily="Nunito,sans-serif" fontWeight="600"
        transform={`rotate(30,${fx+fw+off/2+14},${fy+fh/2+off/4})`}>
        {b ? `b=${b}м` : 'b — эн'}
      </text>
      <text x={fx-10} y={fy+fh/2} fill="#8e8e93" fontSize="11" textAnchor="middle"
        fontFamily="Nunito,sans-serif" fontWeight="600"
        transform={`rotate(-90,${fx-10},${fy+fh/2})`}>
        {H ? `H=${H}м` : 'H — баландлик'}
      </text>
    </svg>
  )
}
