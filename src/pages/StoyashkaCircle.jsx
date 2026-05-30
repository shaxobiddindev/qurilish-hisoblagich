import { useState } from 'react'
import Header from '../components/Header'
import ScreenLayout from '../components/ScreenLayout'
import Card from '../components/Card'
import InputField from '../components/InputField'
import ResultRow from '../components/ResultRow'
import EmptyHint from '../components/EmptyHint'
import CircleSVG from '../components/diagrams/CircleSVG'
import { fmt, toNum } from '../utils/math'

const COLOR = '#4f8ef7'

export default function StoyashkaCircle() {
  const [d, setD] = useState('')
  const [t, setT] = useState('')

  const dn = toNum(d), tn = toNum(t)
  const ready = dn > 0
  const r = ready ? dn / 2 : null
  const area = ready ? Math.PI * r * r : null
  const vol = ready && tn > 0 ? area * tn : null

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#f2f2f7' }}>
      <Header
        title="Айлана майдон"
        subtitle="Стояшка + Засифка"
        icon="fa-solid fa-circle"
        iconBg="#eef2ff"
        iconColor={COLOR}
      />
      <ScreenLayout>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'center', minHeight: 140, alignItems: 'center' }}>
            <CircleSVG d={dn || null} color={COLOR} />
          </div>
        </Card>

        <Card label="Ўлчов">
          <InputField label="Диаметр — D (метр)" value={d} onChange={setD} accentColor={COLOR} />
        </Card>

        <Card label="Материал параметрлари (ихтиёрий)">
          <InputField
            label="Стояшка/засифка қалинлиги (метр)"
            value={t}
            onChange={setT}
            accentColor={COLOR}
            placeholder="масалан 0.05"
          />
        </Card>

        {ready && (
          <Card label="Натижа">
            <ResultRow label="Радиус" unit="метр (м)" value={fmt(r)} color={COLOR} />
            <ResultRow label="Майдон юзи" unit="квадрат метр (м²)" value={fmt(area)} color={COLOR} large />
            {vol !== null && (
              <ResultRow label="Материал ҳажми" unit="куб метр (м³)" value={fmt(vol)} color={COLOR} />
            )}
          </Card>
        )}

        {!ready && <EmptyHint text="Диаметрни киритинг" />}
      </ScreenLayout>
    </div>
  )
}
