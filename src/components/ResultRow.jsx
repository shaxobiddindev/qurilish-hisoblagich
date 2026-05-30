import styles from './ResultRow.module.css'

export default function ResultRow({ label, unit, value, color, large = false }) {
  return (
    <div className={styles.row} style={{ background: color + '14', borderColor: color + '30' }}>
      <div className={styles.left}>
        <div className={styles.label}>{label}</div>
        {unit && <div className={styles.unit}>{unit}</div>}
      </div>
      <div className={styles.value} style={{ color, fontSize: large ? 26 : 22 }}>
        {value ?? '—'}
      </div>
    </div>
  )
}
