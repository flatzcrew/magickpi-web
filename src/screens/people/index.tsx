import type { ScreenEntry } from '../types'
import { Team } from './Team'
import { Matrix } from './Matrix'
import { Indicator } from './Indicator'
import './people.css'

const matrixStates = { default:'Открытый месяц', empty:'Матрица не назначена', error:'Ошибка загрузки', closed:'Закрытый месяц', 'no-facts':'Факты не загружены', 'no-plan':'План не задан' }

export const entries: ScreenEntry[] = [
  { slug:'team', title:'Сотрудники', description:'SCR-02 · Структура команды и краткая матрица сотрудника.',
    states:{default:'Никто не выбран',subs:'Подчинённые',kpi:'Краткая матрица · KPI',smart:'Краткая матрица · SMART',direct:'Сотрудник без подчинённых',empty:'Пустая команда',error:'Ошибка связи','search-empty':'Поиск без результатов'},
    render:state => <Team key={state} state={state} /> },
  { slug:'employee-matrix', title:'Матрица сотрудника', description:'SCR-03 · Итоги, показатели и SMART-задачи сотрудника.', states:matrixStates,
    render:state => <Matrix key={state} state={state} /> },
  { slug:'my-matrix', title:'Моя матрица', description:'SCR-03 · Результат месяца и задачи в ракурсе сотрудника.', states:matrixStates,
    render:state => <Matrix key={state} state={state} own /> },
  { slug:'indicator-card', title:'Карточка KPI', description:'SCR-04 · Значения показателя, шкала и история загрузки.', states:{
    default:'Шкала',journal:'Журнал загрузки','no-fact':'Факт не загружен',empty:'Журнал пуст',error:'Ошибка загрузки'},
    render:state => <Indicator key={state} state={state} /> },
  { slug:'assessment', title:'Оценка за месяц', description:'SCR-09 · Оценка и комментарий руководителя.', states:{
    default:'Выбрана оценка',unselected:'Оценка не выбрана',self:'Есть самооценка',error:'Ошибка сохранения',success:'Оценка сохранена'},
    render:state => <Matrix key={state} state={state} mode="assessment" /> },
  { slug:'period-picker', title:'Выбор периода', description:'SCR-10 · Календарь периода в матрице.', states:{default:'Календарь открыт',closed:'Выбран закрытый месяц'},
    render:state => <Matrix key={state} state={state} mode="period" /> },
]


