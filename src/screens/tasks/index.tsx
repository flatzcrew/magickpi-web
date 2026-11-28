import type { ScreenEntry } from '../types'
import { ButtonDanger, Button, InfoNote, List, Modal, RadioLabel, TaskStatus } from '../../components'
import { Board, names } from './board'
import { Card, Close, Form, Memo, Notifications } from './panels'
import { LiveBoard } from './LiveBoard'

function Reason({state}: {state:string}) {
  const returning = state === 'return'
  return <Modal onClose={() => {}} scroller={false} header={{heading:returning ? 'Вернуть на доработку' : 'Отклонить задачу', headingSize:'lg'}}
    actions={{children:<><Button type="tertiary">Отмена</Button><ButtonDanger disabled>{returning ? 'Вернуть' : 'Отклонить'}</ButtonDanger></>}}>
    <p className="ui-body-1-normal">«{names[returning ? 3 : 0]}»</p>
    <Memo label={returning ? 'Что исправить' : 'Почему отклоняете'} placeholder="Сотрудник увидит этот текст в карточке задачи" />
    {state === 'required' && <InfoNote state="danger">Напишите причину</InfoNote>}
  </Modal>
}
function Batch({state}: {state:string}) {
  const result = state !== 'default'
  return <Modal scroller={false} onClose={() => {}} header={{heading:'Смена статуса',headingSize:'lg',description:'Выберите новый статус для выбранных задач'}}
    actions={{primaryLabel:state === 'partial' ? 'Повторить' : result ? 'Готово' : 'Перевести задачи',secondaryLabel:result ? null : 'Отмена'}}>
    <div className="task-batch">
      <List leftIcon="user-round" description="Пётр Сидоров">Сотрудник</List>
      {result ? <><InfoNote state={state === 'partial' ? 'warning' : 'success'}>{state === 'partial' ? 'Изменено 1 из 2. Не удалось:' : 'Изменено 2 из 2'}</InfoNote>
        {state === 'partial' && <p>{names[1]}</p>}</> :
        <><strong>Задачи</strong>{names.slice(0,2).map(name => <div key={name} className="task-person"><span>{name}</span><TaskStatus status="on-approval" /></div>)}
          <strong>Новый статус</strong>
          <RadioLabel defaultChecked description="Задача согласована, сотрудник начинает работу"><TaskStatus status="in-progress" /></RadioLabel>
          <RadioLabel disabled description="Отклонить задачу"><TaskStatus status="rejected" /></RadioLabel>
          <InfoNote state="warning">Задачи на согласовании нельзя закрыть — сначала переведите их в работу</InfoNote></>}
    </div></Modal>
}

export const entries: ScreenEntry[] = [
  {slug:'tasks',title:'Задачи',description:'SCR-14 · Согласование и закрытие задач команды.',
    states:{default:'На согласовании',toclose:'Ждут закрытия',reject:'Отклонение',return:'Доработка',required:'Причина обязательна',rejected:'Отклонено',empty:'Пусто',error:'Ошибка связи'},
    render:state => state === 'default' ? <LiveBoard /> : <Board state={state}>{['reject','return','required'].includes(state) && <Reason state={state} />}</Board>},
  {slug:'task-card',title:'Карточка задачи',description:'SCR-05 · Исполнитель, значения, файлы и история задачи.',
    states:{default:'В работе',completed:'Закрыта по факту',error:'Ошибка загрузки',deleted:'Задача удалена'},
    render:state => <Board><Card state={state} /></Board>},
  {slug:'task-form',title:'Создание и изменение задачи',description:'SCR-06 · Назначение исполнителей и распределение плана.',
    states:{default:'Одному сотруднику',many:'Нескольким',add:'Добавление сотрудника',edit:'Изменение',validation:'Ошибки полей',sending:'Отправка',error:'Ошибка сохранения',success:'Создана'},
    render:state => <Board><Form key={state} state={state} /></Board>},
  {slug:'task-close',title:'Закрытие задачи',description:'SCR-07 · Фактический результат и подтверждающие файлы.',
    states:{default:'Факт и ошибки файлов',ready:'Файлы готовы',nofact:'Факт не указан',loading:'Загрузка файла',sending:'Отправка',error:'Ошибка отправки',success:'Отчёт отправлен'},
    render:state => <Board><Close key={state} state={state} /></Board>},
  {slug:'batch-status',title:'Смена статуса',description:'SCR-08 · Обработка выбранных задач одного сотрудника.',
    states:{default:'Выбор статуса',success:'Готово',partial:'Частично выполнено'},
    render:state => <Board state="batch"><Batch state={state} /></Board>},
  {slug:'notifications',title:'Уведомления',description:'SCR-11 · События по задачам, показателям и оценкам.',
    states:{default:'Есть непрочитанные',read:'Все прочитаны',empty:'Пусто',error:'Ошибка загрузки'},
    render:state => <Board><Notifications state={state} /></Board>},
]

