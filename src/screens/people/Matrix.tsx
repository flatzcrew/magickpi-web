import { useEffect, useRef, useState } from 'react'
import { Avatar, Button, Datepicker, IconButton, InfoNote, KpiStatus, MatrixRow, Modal, RadioLabel, ResultBanner, Tag, TaskRow, Toast } from '../../components'
import { KpiCardPanel } from '../../sandboxes/screens/panels'
import { KPIS } from '../../sandboxes/screens/data'
import { Notice, Shell, tasks } from './Shared'

const months = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь']
const labels = ['Вес','План','Факт','Выполнение','По шкале','С весом']
const indicators = [
  ['Выручка по торговым точкам','40%','48%'],
  ['Активная клиентская база','20%','100%'],
  ['Доля полки','10%','0%'],
  ['Мерчендайзинг по стандарту','10%','100%'],
  ['SMART-задачи','10%','11%'],
]
const grades = ['+2 · Значительно превосходит ожидания','+1 · Превосходит ожидания','0 · Соответствует ожиданиям','−1 · Частично соответствует','−2 · Не соответствует']

function Assessment({ state, month, close, save }: { state: string; month: string; close: () => void; save: (grade: string) => void }) {
  const [grade,setGrade] = useState(state === 'unselected' ? '' : '−2')
  return <Modal size="large" className="people-assessment" scroller={false} onClose={close}
    header={{ heading: 'Оценка за месяц', description: 'Выберите какую оценку поставите сотруднику' }}
    actions={{ primaryLabel: 'Сохранить', secondaryLabel: 'Отмена', primaryDisabled: !grade, onPrimary: () => save(grade), onSecondary: close }}>
    <div className="people-stack"><div className="people-context"><span>Сотрудник<strong>Пётр Сидоров</strong></span><span>Месяц<strong>{month}</strong></span></div>
      {state === 'self' && <InfoNote>Самооценка сотрудника: +1. Вы можете её изменить</InfoNote>}
      {grades.map(label => <RadioLabel key={label} name="monthly-grade" checked={grade === label.split(' ')[0]} onChange={() => setGrade(label.split(' ')[0])}>{label}</RadioLabel>)}
      <label className="people-field">Комментарий<textarea placeholder="За что такая оценка — сотрудник увидит этот текст" /></label>
      <small>Дата оценки: 21 ноября 2026</small>
      {state === 'error' && <InfoNote state="danger">Не удалось сохранить. Проверьте связь и попробуйте ещё раз</InfoNote>}
    </div></Modal>
}

export function Matrix({ state, own = false, mode = 'matrix' }: { state: string; own?: boolean; mode?: 'matrix' | 'assessment' | 'period' }) {
  const [month,setMonth] = useState(state === 'closed' ? 9 : 10)
  const [picker,setPicker] = useState(mode === 'period' && state !== 'closed')
  const [assessment,setAssessment] = useState(mode === 'assessment' && state !== 'success')
  const [grade,setGrade] = useState(state === 'success' ? '+1' : '')
  const [toast,setToast] = useState(state === 'success')
  const [expanded,setExpanded] = useState(true)
  const [autumn,setAutumn] = useState(false)
  const [kpi,setKpi] = useState(false)
  const [retry,setRetry] = useState(false)
  const [range,setRange] = useState<{start: Date | null; end: Date | null}>({ start:new Date(2026,10,7), end:new Date(2026,10,12) })
  const periodRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!picker) return
    const outside = (e: PointerEvent) => { if (!periodRef.current?.contains(e.target as Node)) setPicker(false) }
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') setPicker(false) }
    document.addEventListener('pointerdown',outside); document.addEventListener('keydown',escape)
    return () => { document.removeEventListener('pointerdown',outside); document.removeEventListener('keydown',escape) }
  },[picker])
  const closed = month < 10
  const monthName = months[month]
  const monthLabel = monthName + ' 2026'
  const noFacts = state === 'no-facts'
  const noPlan = state === 'no-plan'
  const missing = noFacts || noPlan
  const unavailable = mode === 'matrix' && (state === 'empty' || (state === 'error' && !retry))
  function row([name,weight,result]: string[], i: number) {
    const status = result === '100%' ? 'done' : closed || result === '0%' ? 'fail' : 'progress'
    const values = { weight, plan:noPlan ? 'Не задан' : '150', fact:noFacts ? '—' : '162', completion:missing ? '—' : '108%', score:missing ? '—' : '110%', weighted:missing ? '—' : '22%' }
    const open = i === 0 ? () => setKpi(true) : i === 4 ? () => document.getElementById('people-smart')?.scrollIntoView() : undefined
    return <div key={name}>
      {missing ? <div className="people-grid people-values"><KpiStatus status="nodata"/><strong>{name}</strong>{Object.values(values).map((v,j) => <span key={j}>{v}</span>)}</div>
        : <MatrixRow className="people-table-row" name={name} values={values} status={status} statusLabel={result} onClick={open} />}
    </div>
  }
  const evaluation = (existing: boolean) => <div className="people-evaluation"><b>Оценка руководителя</b>{(grade || closed) && <span>{grade || '+1'}</span>}
    {!closed && !own && <Button type="secondary" size="xs" onClick={() => setAssessment(true)}>{grade || existing ? 'Изменить оценку' : 'Оценить'}</Button>}</div>
  return <Shell employee={own} active={own ? 'matrix' : 'team'}><main className="people-matrix" data-closed={closed}>
    {!own && <Button className="people-return" type="tertiary" size="sm" leftIcon="arrow-left" onClick={() => location.assign('/screens/team')}>Сотрудники</Button>}
    <header className="people-matrix-header"><div className="people-person"><Avatar type="text" size="lg" initials="ПС" /><div><strong>Пётр Сидоров</strong><p>торговый представитель</p></div></div>
      <div className="people-period" ref={periodRef}><IconButton type="secondary" icon="chevron-left" aria-label="Предыдущий месяц" disabled={month === 0} onClick={() => setMonth(month-1)} />
        <Button type="tertiary" leftIcon="calendar" rightIcon="chevron-down" onClick={() => setPicker(!picker)}>{monthLabel}</Button>
        <IconButton type="secondary" icon="chevron-right" aria-label="Следующий месяц" disabled={month >= 10} onClick={() => setMonth(month+1)} />
        {picker && <div className="people-calendar"><Datepicker type="range" shortcuts={false} dateField={false} monthNames={months} weekdayShortNames={['Вс','Пн','Вт','Ср','Чт','Пт','Сб']}
          defaultRange={range} onRangeChange={setRange} cancelLabel="Сбросить" applyLabel="Применить" range={range}
          onCancel={() => setRange({start:null,end:null})} onApply={() => { if (range.start) { setMonth(Math.min(10,range.start.getMonth())); setPicker(false) } }} /></div>}
      </div></header>
    {unavailable ? <Notice error={state === 'error'} retry={() => setRetry(true)} title={state === 'empty' ? 'Матрица на ноябрь ещё не назначена' : undefined} detail="Когда её назначат в 1С, показатели появятся здесь" /> : <>
      {closed && <InfoNote>{monthName} закрыт — можно только посмотреть</InfoNote>}
      <ResultBanner title={noFacts ? 'Факты за ноябрь ещё не загружены' : noPlan ? 'План не задан' : 'Результат за ' + monthName.toLowerCase() + ': 79%'} status={missing ? 'nodata' : closed ? 'fail' : 'progress'} />
      <section className="people-section"><h2>Месячный KPI</h2>
        <div className="people-grid people-head">{['Статус','Показатель',...labels].map(label => <span key={label}>{label}</span>)}</div>
        <MatrixRow className="people-table-row" level="group" name="Продажи" status={closed ? 'fail' : 'progress'} expanded={expanded} onExpandedChange={setExpanded} noData={missing}/>
        {indicators.map((v,i) => (i >= 3 || expanded) && row(v,i))}{evaluation(false)}
        <MatrixRow className="people-table-row" level="group" name="Осенние распродажи" status="done" noData={missing} expanded={autumn} onExpandedChange={setAutumn}/>
        {autumn && row(indicators[0],0)}{evaluation(true)}
      </section>
      <section className="people-section" id="people-smart"><div className="people-line"><h2>SMART-задачи</h2>
        <Tag type="warning">На согласовании 2</Tag><Tag type="info">В работе 1</Tag><Tag type="success">Выполнена 1</Tag>
        {!closed && <Button type="primary-gradient">Создать задачу</Button>}</div>
        <InfoNote>{noPlan ? 'План группы не задан' : 'План группы 100 · в задачах 100 · всё распределено'}</InfoNote>
        {tasks.map((t,i) => <div key={i}><TaskRow className="people-table-row" title={t.title} status={t.status} meta={t.meta} selectable={!closed && !own}
          primaryAction={!own && !closed && i < 2 ? {label:'Согласовать'} : null}
          secondaryAction={closed || (own && i !== 2) ? null : {label:i < 2 ? 'Отклонить' : i === 2 ? own ? 'Закрыть задачу' : 'Подробнее' : 'Закрыть'}} />
          </div>)}
      </section></>}
    {assessment && <Assessment state={mode === 'assessment' ? state : 'default'} month={monthLabel} close={() => setAssessment(false)} save={g => { setGrade(g); setAssessment(false); setToast(true) }} />}
    {toast && <Toast className="people-toast" state="success" title="Оценка сохранена" onClose={() => setToast(false)} />}
    {kpi && <KpiCardPanel kpi={KPIS[0]} onClose={() => setKpi(false)} />}
  </main></Shell>
}


