import { useState } from 'react'
import { Button, EmployeeHeader, InfoNote, KpiStatus, ScaleChart, Switcher, Tag, TaskRow } from '../../components'
import { PanelRow, PanelSection, PanelText, PanelValues, ScreenPanel } from '../../sandboxes/screens/ScreenPanel'
import { KPIS } from '../../sandboxes/screens/data'
import { Notice, Shell, tasks } from './Shared'

const journal = [
  ['Факт','980 000 ₽','Ноябрь','22.11','1С','Система'],
  ['Факт','640 000 ₽','Ноябрь','15.11','1С','Система'],
  ['Факт','410 000 ₽','Ноябрь','08.11','1С','Система'],
  ['План','1 200 000 ₽','Ноябрь','01.11','Вручную','И. Котова'],
]

export function Indicator({ state }: { state: string }) {
  const [open,setOpen] = useState(true)
  const [failed,setFailed] = useState(state === 'error')
  const [tab,setTab] = useState(['journal','empty'].includes(state) ? 'journal' : 'chart')
  const kpi = KPIS[0]
  const noFact = state === 'no-fact'
  return <Shell active="tasks"><main className="people-matrix"><h1>Задачи</h1>
    <Switcher items={[{value:'a',label:'На согласовании'},{value:'b',label:'На закрытие'}]} value="a" />
    {['Пётр Сидоров','Мария Белова','Денис Орлов'].map((name,i) => <section className="people-section" key={name}>
      <EmployeeHeader name={name} /><TaskRow title={tasks[i].title} meta={tasks[i].meta} status={tasks[i].status} /></section>)}
    {!open && <Button type="secondary" onClick={() => setOpen(true)}>{kpi.name}</Button>}
    <ScreenPanel open={open} onClose={() => setOpen(false)} title={kpi.name}>
      {failed ? <PanelSection><Notice error retry={() => setFailed(false)} /></PanelSection> : <>
        <PanelSection><PanelRow><KpiStatus status={noFact ? 'nodata' : 'progress'} value={noFact ? undefined : '82%'} /></PanelRow>
          {noFact ? <PanelText>Факт: нет данных · Процент выполнения: нет данных · Результат по шкале: нет данных</PanelText>
            : <PanelValues items={[[ 'Вес','40%'],['План',kpi.plan],['Факт',kpi.fact],['Процент выполнения','82%'],['Результат по шкале','82%'],['Результат с весом','32,8%']]} />}</PanelSection>
        <PanelSection title="О показателе"><PanelText>{kpi.about}</PanelText><PanelText>Единица измерения: {kpi.unit}</PanelText>
          <PanelText>Источник данных: {kpi.source}</PanelText></PanelSection>
        <PanelSection title="Как считается результат"><Switcher size="md" items={[{value:'chart',label:'График результатов'},{value:'journal',label:'Журнал загрузки'}]} value={tab} onChange={setTab} />
          {tab === 'chart' ? <><ScaleChart marker={noFact ? 'hide' : 'show'} />
            <InfoNote state="info">Меньше 80% — результат 0%<br />От 80% до 105% — результат равен выполнению<br />От 105% — результат 117,5%</InfoNote></>
            : state === 'empty' ? <PanelText>Значения за этот месяц ещё не загружены</PanelText> : <div className="people-journal"><table><thead><tr>
              {['Что','Значение','Месяц учёта','Внесено','Источник','Автор'].map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{(noFact ? journal.slice(-1) : journal).map(r => <tr key={r[3]}>{r.map((s,i) => <td key={i}>{i === 0 ? <Tag type="neutral">{s}</Tag> : s}</td>)}</tr>)}</tbody></table></div>}
        </PanelSection></>}
    </ScreenPanel></main></Shell>
}


