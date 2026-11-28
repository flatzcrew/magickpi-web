import type { ReactNode } from 'react'
import { Avatar, Button, Checkbox, Chip, FileItem, InfoNote, InputField, List, NotificationItem, PlanPerEmployeeRow, Switcher, TaskStatus } from '../../components'
import { PanelPerson, PanelSection, PanelText, PanelValues, ScreenPanel } from '../../sandboxes/screens/ScreenPanel'
import { TaskCardPanel } from '../../sandboxes/screens/panels'
import { TASKS } from '../../sandboxes/screens/data'
import { Feedback, names } from './board'

const task = TASKS[0]
const noop = () => {}
const saveError = 'Не удалось сохранить. Проверьте связь и попробуйте ещё раз'
function Actions({ primary, disabled, cancel = 'Отмена' }: {primary: string; disabled?: boolean; cancel?: string}) {
  return <><Button type="primary-gradient" size="lg" disabled={disabled}>{primary}</Button><Button type="tertiary" size="lg">{cancel}</Button></>
}
function Panel({title, footer, children}: {title:string; footer?:ReactNode; children:ReactNode}) {
  return <ScreenPanel open onClose={noop} title={title} footer={footer}>{children}</ScreenPanel>
}
function About({ closed = false, closeForm = false }: { closed?: boolean; closeForm?: boolean }) {
  return <><div><TaskStatus status={closed ? 'closed-fact' : 'in-progress'} /></div>
    <h3 className="ui-title-2-semibold">{task.title}</h3><PanelText>{task.description}</PanelText>
    <PanelValues columns={closeForm ? 1 : 3} items={closeForm ? [['План',task.plan]] : [['План',task.plan],['Факт','25'],['Вес','25']]} /></>
}
function Evidence() {
  return <><FileItem icon="image" name="Фото_дегустация_1.jpg" size="2,4 МБ" state="done" />
    <FileItem icon="doc" name="Отчёт.xlsx" size="48 КБ" state="done" /></>
}

export function Card({state}: {state:string}) {
  if (state === 'default') return <TaskCardPanel task={task} onClose={noop} />
  if (state !== 'completed') return <Panel title="Задание" footer={<Button type="tertiary" size="lg">Закрыть</Button>}>
    <PanelSection><Feedback deleted={state === 'deleted'} /></PanelSection></Panel>
  return <Panel title="Задание" footer={<Button type="tertiary" size="lg">Вернуть в работу</Button>}>
    <PanelSection><About closed /></PanelSection>
    <PanelSection title="Исполнитель"><PanelPerson avatar={<Avatar size="sm" initials="ПС" type="text" />} {...task.assignee} /></PanelSection>
    <PanelSection title="Файлы"><Evidence /></PanelSection>
    <PanelSection title="История">{['Выполнена','На согласовании','В работе'].map(status =>
      <List key={status} leftIcon="user-round" description="09.11, 14:22">Андрей Смирнов · перевёл в «{status}»</List>)}</PanelSection>
  </Panel>
}

export function Close({state}: {state:string}) {
  if (state === 'success') return <Panel title="Закрыть задачу"><PanelSection><InfoNote state="success">Отчёт отправлен руководителю</InfoNote></PanelSection></Panel>
  return <Panel title="Закрыть задачу" footer={<Actions primary={state === 'sending' ? 'Отправляем…' : 'Закрыть'} cancel="Отменить" disabled={['nofact','sending','loading'].includes(state)} />}>
    <PanelSection><About closeForm />
      <InputField inputLabel="Факт" inputMode="decimal" defaultValue={state === 'nofact' ? '' : '25'}
        state={state === 'nofact' ? 'danger' : undefined} inputHint={state === 'nofact' ? 'Укажите, сколько сделано' : 'Сколько сделано из плана 25'} /></PanelSection>
    <PanelSection title="Файлы"><PanelText>Подтвердите файлами Excel, PDF, фото и сканы, до 20 МБ каждый</PanelText>
      <div><Button type="secondary">Прикрепить файлы</Button></div><Evidence />
      {state === 'default' && <><FileItem state="error" name="Скан_акта.pdf" />
        <FileItem state="error" name="Скан_акта2.pdf" errorText="Файл не загрузился. Попробуйте снова." /></>}
      {state === 'loading' && <FileItem state="loading" name="Скан_акта.pdf" />}
      {state === 'error' && <InfoNote state="danger">{saveError}</InfoNote>}
    </PanelSection></Panel>
}

export function Memo({label, value, placeholder}: {label:string; value?:string; placeholder?:string}) {
  return <label className="task-memo ui-caption-2-medium">{label}
    <textarea defaultValue={value} placeholder={placeholder} rows={3} className="ui-body-1-normal" /></label>
}

const people = ['Пётр Сидоров','Ольга Сидорова','Павел Безумнов']
export function Form({state}: {state:string}) {
  const edit = state === 'edit'
  const many = ['many','validation','sending','error','success'].includes(state)
  if (state === 'add') return <Panel title="Добавить сотрудника" footer={<Actions primary="Сохранить" />}>
    <PanelSection><div className="task-chips">{people.map(name => <Chip size="sm" key={name} rightIcon="cross">{name}</Chip>)}</div></PanelSection>
    <PanelSection><InputField aria-label="Найти сотрудника" defaultValue="Безу" leftIcon="search" />
      {[['Павел Безумнов','дворник'],['Алиса Безурокова','рекрутер']].map(([name,role],i) =>
        <div className="task-person" key={name}><PanelPerson name={name} role={role} avatar={<Avatar type="text" initials={i ? 'АБ' : 'ПБ'} />} />
          <Checkbox aria-label={name} defaultChecked={!i} /></div>)}</PanelSection></Panel>
  const footer = <div className="task-form-footer">
    {!edit && <InfoNote state="default">Задача сразу будет в работе у каждого — согласование не нужно</InfoNote>}
    <div><Actions primary={edit ? 'Сохранить' : state === 'sending' ? 'Создаём…' : 'Создать'} disabled={['many','validation','sending'].includes(state)} /></div>
  </div>
  return <Panel title={edit ? 'Изменить задачу' : 'Новая задача'} footer={footer}>
    <PanelSection>
      <InputField inputLabel="Название" defaultValue={state === 'validation' ? '' : 'Выкладка новогодней продукции на отдельной стойке'}
        state={state === 'validation' ? 'danger' : undefined} inputHint={state === 'validation' ? 'Напишите название задачи' : undefined} />
      <Memo label="Описание" value="Стойка у входа, не менее 6 SKU, фото до и после" />
      {!edit && <><h3 className="ui-title-2-semibold">Кому</h3><Switcher value={many ? 'many' : 'one'} items={[
        {value:'one',label:'Одному сотруднику'},{value:'many',label:'Нескольким'},
      ]} /></>}
      {many && <><div className="task-chips">{people.slice(0,2).map(name => <Chip size="sm" key={name} rightIcon="cross">{name}</Chip>)}
        <Chip type="selected" size="sm" rightIcon="add">Добавить сотрудника</Chip></div>
        <h3 className="ui-title-2-semibold">План для каждого</h3>
        <PlanPerEmployeeRow /><PlanPerEmployeeRow name={people[1]} state={['many','validation'].includes(state) ? 'error' : 'default'} /></>}
      {state === 'error' && <InfoNote state="danger">{saveError}</InfoNote>}
      {state === 'success' && <InfoNote state="success">Задача создана для 2 сотрудников</InfoNote>}
    </PanelSection>
    {edit && <PanelSection><div className="task-person"><h3 className="ui-title-2-semibold">Сотрудники</h3>
      <Chip size="sm" rightIcon="add" type="selected">Добавить сотрудника</Chip></div><PlanPerEmployeeRow /></PanelSection>}
  </Panel>
}

const events = [
  ['history','10:42','Пётр Сидоров отправил задачу «' + names[0] + '» на согласование'],
  ['check','09:15','Мария Иванова выполнила задачу «Выкладка новинки в 10 точках»'],
  ['info','08:30','Загружен факт по показателю «Выручка по торговым точкам»'],
  ['history','08:00','Через 2 дня закрытие ноября — подведите итоги'],
  ['history','17:20','Денис Орлов отправил задачу «' + names[1] + '» на согласование'],
  ['star','12:05','Поставлена оценка за октябрь'],
]
export function Notifications({state}: {state:string}) {
  return <Panel title="Уведомления"><PanelSection>
    {state === 'empty' || state === 'error' ? <Feedback empty={state === 'empty' ? 'Новых уведомлений нет' : undefined} /> :
      <><div><Button type="tertiary" size="sm">Отметить всё прочитанным</Button></div>
        {['Сегодня','Вчера'].map((day,i) => <section className="task-events" key={day}><h3 className="ui-caption-2-medium">{day}</h3>
          {(i ? events.slice(4) : events.slice(0,4)).map(([icon,time,text],j) =>
            <NotificationItem key={time} read={state === 'read' || Boolean(i) || j === 3} {...{icon,time,text}} />)}</section>)}</>}
  </PanelSection></Panel>
}

