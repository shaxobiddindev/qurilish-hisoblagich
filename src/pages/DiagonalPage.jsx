import { useState } from 'react'
import Header from '../components/Header'
import ScreenLayout from '../components/ScreenLayout'
import Card from '../components/Card'
import InputField from '../components/InputField'
import ResultRow from '../components/ResultRow'
import EmptyHint from '../components/EmptyHint'
import DiagonalSVG from '../components/diagrams/DiagonalSVG'
import { fmt, toNum } from '../utils/math'

const COLOR = '#0cad80'

export default function DiagonalPage() {
  const [w, setW] = useState('')
  const [h, setH] = useState('')

  const wn = toNum(w)
  const hn = toNum(h)
  const ready = wn > 0 && hn > 0
  const d = ready ? Math.sqrt(wn * wn + hn * hn) : null

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#f2f2f7' }}>
      <Header
        title="Диагонал топиш"
        icon="fa-solid fa-ruler-combined"
        iconBg="#e6faf6"
        iconColor={COLOR}
      />
      <ScreenLayout>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'center', minHeight: 140, alignItems: 'center' }}>
            <DiagonalSVG w={wn || null} h={hn || null} d={d ? fmt(d) : null} />
          </div>
        </Card>

        <Card label="Ўлчовларни киритинг">
          <InputField label="Эн — а (метр)" value={w} onChange={setW} accentColor={COLOR} />
          <InputField label="Бўй — b (метр)" value={h} onChange={setH} accentColor={COLOR} />
        </Card>

        {ready && d !== null && (
          <Card label="Натижа">
            <ResultRow
              label="Диагонал"
              unit="метр (м)"
              value={fmt(d)}
              color={COLOR}
              large
            />
          </Card>
        )}

        {!ready && <EmptyHint text="Эн ва бўйни киритинг" />}
      </ScreenLayout>
    </div>
  )
}
