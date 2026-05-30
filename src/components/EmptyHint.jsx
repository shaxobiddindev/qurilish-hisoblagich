import styles from './EmptyHint.module.css'

export default function EmptyHint({ text = 'Қийматларни киритинг' }) {
  return (
    <div className={styles.hint}>
      <span className={styles.icon}><i className="fa-solid fa-pen"></i></span>
      <span>{text}</span>
    </div>
  )
}
