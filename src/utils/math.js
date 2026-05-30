/**
 * Sonni chiroyli formatda ko'rsatadi
 * @param {number} n
 * @param {number} decimals
 * @returns {string}
 */
export function fmt(n, decimals = 4) {
  if (n === null || n === undefined || isNaN(n)) return '—'
  const s = parseFloat(n.toFixed(decimals))
  return s % 1 === 0 ? s.toString() : parseFloat(n.toFixed(decimals)).toString()
}

/**
 * Input qiymatini float ga o'giradi, 0 dan kichik bo'lsa 0 qaytaradi
 */
export function toNum(val) {
  const n = parseFloat(val)
  return isNaN(n) || n < 0 ? 0 : n
}
