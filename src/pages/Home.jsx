import { useNav } from '../context/NavContext'
import styles from './Home.module.css'

const MENU = [
  {
    id: 'diagonal',
    icon: 'fa-solid fa-ruler-combined',
    iconBg: '#e6faf6',
    iconColor: '#0cad80',
    name: 'Диагонал топиш',
    desc: 'Эн ва бўй орқали диагонал',
  },
  {
    id: 'stoyashka',
    icon: 'fa-solid fa-layer-group',
    iconBg: '#eef2ff',
    iconColor: '#4f8ef7',
    name: 'Стояшка + Засифка',
    desc: 'Майдон юзи ва материал ҳажми',
  },
  {
    id: 'xona',
    icon: 'fa-solid fa-house',
    iconBg: '#fff4e6',
    iconColor: '#f5a623',
    name: 'Хона деворлари юзи',
    desc: 'Девор юзи ва материал ҳажми',
  },
]

export default function Home() {
  const { push } = useNav()

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.badge}>Уста Алла учун!</div>
        <h1 className={styles.title}>Ҳисоблагич</h1>
        <p className={styles.tagline}>Қурилиш ҳисоблари тез ва аниқ</p>
      </div>

      {/* Menu */}
      <div className={styles.list}>
        <div className={styles.sectionLabel}>БЎЛИМЛАР</div>
        {MENU.map((m, i) => (
          <button
            key={m.id}
            className={styles.btn}
            onClick={() => push(m.id)}
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <div className={styles.iconWrap} style={{ background: m.iconBg }}>
              <span style={{ color: m.iconColor, fontSize: 22 }}><i className={m.icon}></i></span>
            </div>
            <div className={styles.btnText}>
              <div className={styles.btnName}>{m.name}</div>
              <div className={styles.btnDesc}>{m.desc}</div>
            </div>
            <svg className={styles.chevron} width="8" height="14" viewBox="0 0 8 14" fill="none">
              <path d="M1 1L7 7L1 13" stroke="#c7c7cc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        ))}
      </div>
    </div>
  )
}
