import styles from './Card.module.css'

export default function Card({ label, children, style }) {
  return (
    <div className={styles.card} style={style}>
      {label && <div className={styles.label}>{label}</div>}
      {children}
    </div>
  )
}
