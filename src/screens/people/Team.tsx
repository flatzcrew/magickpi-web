import { useState } from 'react'
import { EmployeeCard, EmployeeHeader, InputField, KpiCard, MonthProgress, Switcher, TaskCard } from '../../components'
import type { KpiStatusStatus } from '../../components'
import { Notice, Shell, tasks } from './Shared'

const people = [
  ['Пётр Сидоров', 'руководитель фондового рынка', '60%', 'progress'],
  ['Павел Безумнов', 'дворник', '100%', 'done'],
  ['Олег Монголов', 'торговый представитель', '60%', 'progress'],
  ['Ирина Чипинкосова', 'секретарь', '0%', 'fail'],
  ['Михаил Зубенко', 'кассир', '100%', 'done'],
] as const

export function Team({ state }: { state: string }) {
  const [view, setView] = useState(state)
  const [query, setQuery] = useState(state === 'search-empty' ? 'Смирнова' : '')
  const [person, setPerson] = useState(state === 'direct' ? 1 : 0)
  const [tab, setTab] = useState(state === 'smart' ? 'smart' : 'kpi')
  const detail = ['kpi','smart','direct'].includes(view)
  const subs = view === 'subs' || (detail && person !== 1)
  const card = (i: number, header = false) => {
    const [name, role, percent, status] = people[i]
    return <EmployeeCard key={name} name={name} role={role} status={status as KpiStatusStatus} statusValue={percent}
      selected={!header && ((i === 0 && subs) || (i === person && detail))}
      footer={!header && (i === 0 || i === 2) ? '16 подчинённых · 19 открытых заданий' : undefined}
      onExpand={() => { setPerson(i); setTab('kpi'); setView(i === 0 && !header ? 'subs' : i === 1 ? 'direct' : 'kpi') }} />
  }
  const filtered = [0,1].filter(i => people[i].slice(0,2).join(' ').toLowerCase().includes(query.toLowerCase().trim()))
  return <Shell active="team"><main className="people-team" data-stage={detail ? 'detail' : subs ? 'subs' : 'list'}>
    <section className="people-col people-list"><h1>Сотрудники</h1>
      {view === 'empty' ? <Notice title="В команде пока никого нет" detail="Сотрудники появятся, когда их закрепят за вами в 1С" />
        : view === 'error' ? <Notice error retry={() => setView('default')} /> : <>
        <p>12 сотрудников · 2 в красной зоне</p>
        <InputField placeholder="Поиск сотрудника" aria-label="Поиск сотрудника" value={query} onChange={e => { setQuery(e.target.value); setView('default') }} />
        {filtered.map(i => card(i))}
        {!filtered.length && <Notice title="Никого не нашли" detail="Проверьте написание или поищите по должности" />}
      </>}
    </section>
    {subs && <section className="people-col people-subs">
      <h1>Подчинённые</h1>{card(0,true)}{[2,3,4].map(i => card(i))}</section>}
    {detail ? <section className="people-col people-detail">
      
      <h1>Матрица сотрудника</h1><EmployeeHeader name={people[person][0]} role={people[person][1]} />
      <MonthProgress label="Месячный прогресс" period="ноябрь 2026" value={person === 1 ? 100 : 50} valueText={people[person][2]} status={people[person][3]} />
      <Switcher size="md" items={[{value:'kpi',label:'Месячный KPI'},{value:'smart',label:'SMART-задачи'}]} value={tab} onChange={setTab} />
      {tab === 'kpi' ? <KpiCard name="Осенние распродажи" onOpen={() => location.assign('/screens/employee-matrix')} />
        : tasks.map((t,i) => <TaskCard key={i} status={t.status} title={t.title} plan={i === 3 ? '50' : '25'} />)}
    </section> : !['empty','error'].includes(view) && <section className="people-col people-prompt"><Notice detail="Выберите сотрудника, чтобы открыть его матрицу или список его подчинённых" /></section>}
  </main></Shell>
}


