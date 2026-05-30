import styles from './ScreenLayout.module.css'

export default function ScreenLayout({ children }) {
  return (
    <div className={styles.layout}>
      <div className={styles.scroll}>
        {children}
      </div>
    </div>
  )
}
