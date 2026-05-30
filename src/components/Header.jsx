import { useNav } from '../context/NavContext'
import styles from './Header.module.css'

export default function Header({ title, subtitle, icon, iconBg, iconColor }) {
  const { pop, canGoBack } = useNav()

  return (
    <header className={styles.header}>
      {canGoBack && (
        <button className={styles.back} onClick={pop} aria-label="Орқага">
          <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
            <path d="M9 1L1 9L9 17" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      )}
      {icon && (
        <div
          className={styles.icon}
          style={{ background: iconBg, color: iconColor }}
        >
          <i className={icon}></i>
        </div>
      )}
      <div className={styles.titles}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </header>
  )
}
