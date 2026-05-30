import { useNav } from '../context/NavContext'
import Header from '../components/Header'
import styles from './Home.module.css'

const COLOR = '#4f8ef7'

const SUBS = [
  { id: 'stoyashka-rect',   icon: 'fa-solid fa-square', name: 'Тўртбурчак майдон',   desc: 'Эн × Бўй' },
  { id: 'stoyashka-tri',    icon: 'fa-solid fa-play fa-rotate-270', name: 'Учбурчак майдон',     desc: '½ × Асос × Баландлик' },
  { id: 'stoyashka-circle', icon: 'fa-solid fa-circle', name: 'Айлана майдон',       desc: 'π × r² — диаметр орқали' },
]

export default function StoyashkaMenu() {
  const { push } = useNav()

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#f2f2f7' }}>
      <Header
        title="Стояшка + Засифка"
        subtitle="Майдон турини танланг"
        icon="fa-solid fa-layer-group"
        iconBg="#eef2ff"
        iconColor={COLOR}
      />
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto', flex: 1 }}>
        <div className={styles.sectionLabel}>МАЙДОН ТУРИ</div>
        {SUBS.map((s, i) => (
          <button
            key={s.id}
            className={styles.btn}
            onClick={() => push(s.id)}
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <div className={styles.iconWrap} style={{ background: '#eef2ff' }}>
              <span style={{ color: COLOR, fontSize: 22 }}><i className={s.icon}></i></span>
            </div>
            <div className={styles.btnText}>
              <div className={styles.btnName}>{s.name}</div>
              <div className={styles.btnDesc}>{s.desc}</div>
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
