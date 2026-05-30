import { useState } from 'react'
import Header from '../components/Header'
import ScreenLayout from '../components/ScreenLayout'
import Card from '../components/Card'
import InputField from '../components/InputField'
import ResultRow from '../components/ResultRow'
import EmptyHint from '../components/EmptyHint'
import RoomSVG from '../components/diagrams/RoomSVG'
import { fmt, toNum } from '../utils/math'

const COLOR = '#f5a623'

export default function XonaPage() {
  const [a, setA] = useState('')
  const [b, setB] = useState('')
  const [H, setH] = useState('')
  const [door, setDoor] = useState('')
  const [win, setWin] = useState('')
  const [t, setT] = useState('')

  const an = toNum(a), bn = toNum(b), Hn = toNum(H)
  const doorN = toNum(door), winN = toNum(win), tn = toNum(t)
  const ready = an > 0 && bn > 0 && Hn > 0

  const total = ready ? 2 * (an + bn) * Hn : null
  const net = ready ? Math.max(0, total - doorN - winN) : null
  const vol = ready && tn > 0 ? net * tn : null

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#f2f2f7' }}>
      <Header
        title="Хона деворлари юзи"
        icon="fa-solid fa-house"
        iconBg="#fff4e6"
        iconColor={COLOR}
      />
      <ScreenLayout>
        <Card>
          <div style={{ display: 'flex', justifyContent: 'center', minHeight: 140, alignItems: 'center' }}>
            <RoomSVG a={an || null} b={bn || null} H={Hn || null} />
          </div>
        </Card>

        <Card label="Хона ўлчовлари">
          <InputField label="Узунлик — а (метр)" value={a} onChange={setA} accentColor={COLOR} />
          <InputField label="Эн — b (метр)" value={b} onChange={setB} accentColor={COLOR} />
          <InputField label="Баландлик — H (метр)" value={H} onChange={setH} accentColor={COLOR} />
        </Card>

        <Card label="Айиришлар (ихтиёрий)">
          <InputField
            label="Эшиклар юзи жами (метр²)"
            value={door}
            onChange={setDoor}
            accentColor={COLOR}
            placeholder="0"
          />
          <InputField
            label="Деразалар юзи жами (метр²)"
            value={win}
            onChange={setWin}
            accentColor={COLOR}
            placeholder="0"
          />
        </Card>

        <Card label="Материал параметрлари (ихтиёрий)">
          <InputField
            label="Шпаклёвка/бўёқ қалинлиги (метр)"
            value={t}
            onChange={setT}
            accentColor={COLOR}
            placeholder="масалан 0.003"
          />
        </Card>

        {ready && (
          <Card label="Натижа">
            <ResultRow
              label="Деворлар умумий юзи"
              unit="квадрат метр (м²)"
              value={fmt(total)}
              color={COLOR}
              large
            />
            <ResultRow
              label="Тоза девор юзи (эшик/дераза айирилган)"
              unit="квадрат метр (м²)"
              value={fmt(net)}
              color={COLOR}
            />
            {vol !== null && (
              <ResultRow
                label="Материал ҳажми"
                unit="куб метр (м³)"
                value={fmt(vol)}
                color={COLOR}
              />
            )}
          </Card>
        )}

        {!ready && <EmptyHint text="Хона ўлчовларини киритинг" />}
      </ScreenLayout>
    </div>
  )
}
