import { useState } from 'react'
import styles from './InputField.module.css'

export default function InputField({ label, value, onChange, placeholder = '0', accentColor = '#007aff' }) {
  const [focused, setFocused] = useState(false)

  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <input
        className={styles.input}
        type="number"
        inputMode="decimal"
        min="0"
        step="any"
        value={value}
        onChange={e => {
          const raw = e.target.value.replace(/-/g, '')
          onChange(raw)
        }}
        placeholder={placeholder}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          borderColor: focused ? accentColor : (value ? accentColor + '55' : '#e5e5ea'),
          background: focused ? '#fff' : '#f2f2f7',
        }}
      />
    </div>
  )
}
