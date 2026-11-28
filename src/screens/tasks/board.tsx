import { BatchBar, Button, EmployeeGroupHeader, KipiAvatar, KipiLauncher, Sidebar, Switcher, TaskRow } from '../../components'
import type { ReactNode } from 'react'
import { EMPLOYEES } from '../../sandboxes/screens/data'
import './tasks.css'

export const names = [
  'Ввести 5 новых торговых точек в Заречном районе',
  'Провести дегустацию в 3 магазинах сети',
  'Обновить ценники в 12 точках после переоценки',
  'Собрать заявки на новогоднюю выкладку',
  'Обучить нового мерчендайзера стандарту выкладки',
]
const plans = [25, 25, 30, 40, 20]
const days = [3, 4, 5, 5, 6]
const navigation = [{ items: [
  { value: 'kipi', label: 'Ассистент Кипи', icon: 'ai' },
  { value: 'matrix', label: 'Моя матрица', icon: 'chart' },
  { value: 'team', label: 'Сотрудники', icon: 'users' },
  { value: 'tasks', label: 'Задачи', icon: 'list', tag: '8' },
] }]

export function Feedback({ empty, deleted }: { empty?: string; deleted?: boolean }) {
  return <div className="task-feedback">
    <KipiAvatar size={96} state={empty ? 'success' : 'error'} />
    <strong className="ui-title-2-medium">{empty || (deleted ? 'Задача удалена' : 'Не удалось загрузить данные')}</strong>
    {!empty && <><p>{deleted ? 'Эта задача больше недоступна' : '1С сейчас не отвечает. Попробуйте ещё раз через минуту'}</p>
      <Button type="secondary">{deleted ? 'Назад' : 'Повторить'}</Button></>}
  </div>
}

export function Board({ state = 'default', children }: { state?: string; children?: ReactNode }) {
  const done = state === 'toclose' || state === 'return'
  const groups = done ? [[1, 3, 4], [2, 2]] : [[0, 0, 1], [2, 2], [1, 3, 4]]
  const selected = !done && !['empty','error','rejected'].includes(state)
  return <div className="task-stage">
    <div className="task-sidebar"><Sidebar value="tasks" sections={navigation} cta={false} subtitle="ver. 1.0" headerAction={{icon:'sidebar'}} /></div>
    <div className="task-main">
      <header><h1>Задачи</h1><Button type="secondary" size="lg">Создать задачу</Button></header>
      <Switcher size="lg" value={done ? 'done' : 'pending'} items={[
        {value:'pending', label:'На согласовании · ' + (state === 'empty' ? 0 : state === 'rejected' ? 4 : 5)},
        {value:'done',label:'Ждут закрытия · 3'},
      ]} />
      {state === 'empty' || state === 'error' ? <Feedback empty={state === 'empty' ? 'Задач на согласовании нет' : undefined} /> :
        groups.map(([person, ...indices]) => {
          const employee = EMPLOYEES[person]
          const rows = indices.filter(i => state !== 'rejected' || i !== 0)
          return <section className="task-group" key={employee.id}>
            <EmployeeGroupHeader name={employee.name} role={person === 2 ? 'Торговый представитель' : employee.role} initials={employee.initials}
              count={rows.length === 1 ? '1 задача' : '2 задачи'} matrixArrow />
            {rows.map(i => <TaskRow key={i} selectable={!done} selected={selected && (i === 0 || (state === 'batch' && i === 1))}
              title={names[i]} status={done ? (i === 4 ? 'rejected' : 'done') : 'on-approval'}
              meta={'план ' + plans[i] + (done ? ['','',' · факт 24 · 1 файл',' · факт 40 · 2 файла',' · факт 20'][i] : ' · отправлена ' + days[i] + ' ноября')}
              primaryAction={done ? null : {label:'Согласовать'}} secondaryAction={{label:done ? 'Вернуть' : 'Отклонить'}} />)}
          </section>
        })}
      {selected && !children && <BatchBar count="Выбрано 1 у Петра Сидорова" />}
      {state === 'rejected' && <p role="status">Задача отклонена, сотрудник получит уведомление</p>}
      <div className="task-launch"><KipiLauncher /></div>
    </div>
    {children}
  </div>
}

