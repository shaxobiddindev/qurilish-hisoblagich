import { useState } from 'react'
import Header from '../components/Header'
import ScreenLayout from '../components/ScreenLayout'
import Card from '../components/Card'
import InputField from '../components/InputField'
import ResultRow from '../components/ResultRow'
import EmptyHint from '../components/EmptyHint'
import TriSVG from '../components/diagrams/TriSVG'
import { fmt, toNum } from '../utils/math'

const COLOR = '#4f8ef7'

export default function StoyashkaTri() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [c, setC] = useState('')
  const [t, setT] = useState('')

  const an = toNum(a), bn = toNum(b), cn = toNum(c), tn = toNum(t)
  const ready = an > 0 && bn > 0 && cn > 0

  // Uchburchak tomonlari to'g'ri ekanligini tekshirish
  const isValidTriangle = ready && (an + bn > cn) && (an + cn > bn) && (bn + cn > an)

  // Geron formulasi: s = (a+b+c)/2, Area = √(s·(s-a)·(s-b)·(s-c))
  const s = ready ? (an + bn + cn) / 2 : 0
  const area = isValidTriangle ? Math.sqrt(s * (s - an) * (s - bn) * (s - cn)) : null
  const vol = area !== null && tn > 0 ? area * tn : null

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#f2f2f7' }}>
      <Header
        title="Учбурчак майдон"
        subtitle="Стояшка + Засифка"
        icon="fa-solid fa-play fa-rotate-270"
        iconBg="#eef2ff"
        iconColor={COLOR}
      />
      <ScreenLayout>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'center', minHeight: 140, alignItems: 'center' }}>
            <TriSVG a={an || null} b={bn || null} c={cn || null} color={COLOR} />
          </div>
        </Card>

        <Card label="Ўлчовлар">
          <InputField label="1-томон — a (метр)" value={a} onChange={setA} accentColor={COLOR} />
          <InputField label="2-томон — b (метр)" value={b} onChange={setB} accentColor={COLOR} />
          <InputField label="3-томон — c (метр)" value={c} onChange={setC} accentColor={COLOR} />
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

        {ready && !isValidTriangle && (
          <Card>
            <div style={{
              padding: '12px 16px',
              background: '#fff3f3',
              borderRadius: 10,
              color: '#e53e3e',
              fontSize: 14,
              fontWeight: 600,
              textAlign: 'center'
            }}>
              ⚠️ Бу ўлчовлар билан учбурчак ясаб бўлмайди
            </div>
          </Card>
        )}

        {isValidTriangle && (
          <Card label="Натижа">
            <ResultRow label="Майдон юзи" unit="квадрат метр (м²)" value={fmt(area)} color={COLOR} large />
            {vol !== null && (
              <ResultRow label="Материал ҳажми" unit="куб метр (м³)" value={fmt(vol)} color={COLOR} />
            )}
          </Card>
        )}

        {!ready && <EmptyHint text="Учта томон ўлчовини киритинг" />}
      </ScreenLayout>
    </div>
  )
}
