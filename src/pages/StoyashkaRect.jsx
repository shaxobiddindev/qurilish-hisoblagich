import { useState } from 'react'
import Header from '../components/Header'
import ScreenLayout from '../components/ScreenLayout'
import Card from '../components/Card'
import InputField from '../components/InputField'
import ResultRow from '../components/ResultRow'
import EmptyHint from '../components/EmptyHint'
import RectSVG from '../components/diagrams/RectSVG'
import { fmt, toNum } from '../utils/math'

const COLOR = '#4f8ef7'

export default function StoyashkaRect() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [t, setT] = useState('')

  const an = toNum(a), bn = toNum(b), tn = toNum(t)
  const ready = an > 0 && bn > 0
  const area = ready ? an * bn : null
  const vol = ready && tn > 0 ? area * tn : null

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#f2f2f7' }}>
      <Header
        title="Тўртбурчак майдон"
        subtitle="Стояшка + Засифка"
        icon="fa-solid fa-square"
        iconBg="#eef2ff"
        iconColor={COLOR}
      />
      <ScreenLayout>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'center', minHeight: 140, alignItems: 'center' }}>
            <RectSVG a={an || null} b={bn || null} color={COLOR} />
          </div>
        </Card>

        <Card label="Ўлчовлар">
          <InputField label="Эн — а (метр)" value={a} onChange={setA} accentColor={COLOR} />
          <InputField label="Бўй — b (метр)" value={b} onChange={setB} accentColor={COLOR} />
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
            <ResultRow label="Майдон юзи" unit="квадрат метр (м²)" value={fmt(area)} color={COLOR} large />
            {vol !== null && (
              <ResultRow label="Материал ҳажми" unit="куб метр (м³)" value={fmt(vol)} color={COLOR} />
            )}
          </Card>
        )}

        {!ready && <EmptyHint text="Эн ва бўйни киритинг" />}
      </ScreenLayout>
    </div>
  )
}
