import { Button, Chip, DashboardInfo, Icon, InputField, KipiAvatar, KipiMessage, KpiStatus, Link, Sidebar } from '../../components'
import { EMPLOYEES } from '../../sandboxes/screens/data'
import panel from '../../sandboxes/screens/KipiPage.module.css'
import s from './entry.module.css'
import profilePhoto from './profile.png'

const nav = [
  { value: 'kipi', label: 'Ассистент Кипи', icon: 'ai' },
  { value: 'matrix', label: 'Моя матрица', icon: 'pie-chart' },
  { value: 'team', label: 'Сотрудники', icon: 'users' },
  { value: 'tasks', label: 'Задачи', icon: 'list', tag: '8' },
]

export function Navigation({ employee = false, active }: { employee?: boolean; active?: string }) {
  const items = employee ? nav.filter(item => item.value === 'kipi' || item.value === 'matrix').map(item => ({ ...item, tag: undefined })) : nav
  return <div className={s.navigation}>
    <Sidebar cta={false} sections={[{ items }]} value={active} subtitle="ver. 1.0"
      profile={employee ? { name: EMPLOYEES[0].name, subtitle: EMPLOYEES[0].role } : { name: 'Андрей Смирнов', subtitle: 'Procter&Gamble', src: profilePhoto, icon: 'edit-note' }}
      headerAction={{ icon: 'panel', 'aria-label': 'Свернуть' }} />
  </div>
}

const tiles = [
  ['На согласовании', '5 задач', 'у 3 сотрудников'],
  ['Ждут закрытия', '3 задачи', 'у 2 сотрудников'],
  ['Команда', '2 сотрудника', 'в красной зоне'],
]
const managerQuestions = ['Покажи задачи на согласовании', 'Найди сотрудника', 'Кто в команде в красной зоне?', 'Как считается мой результат?']
const ownQuestions = ['Что у меня по задачам?', 'Как считается мой результат?', 'Сколько осталось до плана?', 'Что по моей матрице?']

export function Home({ state }: { state: string }) {
  const employee = state === 'employee'
  const noTasks = state === 'empty'
  const unavailable = state === 'error'
  const search = ['reply', 'notfound', 'thinking'].includes(state)
  const person = EMPLOYEES[0]
  const greeting = employee ? 'Добрый день, Пётр! За ноябрь в вашей матрице 2 задачи ещё не отправлены. С чего начнём?'
    : noTasks || unavailable ? 'Добрый день, Андрей! С чего начнём?' : undefined
  return <div className={s.shell}>
    <Navigation employee={employee} active="kipi" />
    <main className={s.home}>
      <section className={s.chat}>
        <header><h1 className="ui-heading-1-semibold">Ассистент Кипи</h1><p>Ваш личный помощник на портале</p></header>
        <div className={s.feed}>
          <KipiMessage text={greeting} />
          {search && <KipiMessage author="user" avatarSrc={profilePhoto} text={state === 'notfound' ? 'Найди Сидарова' : 'Найди Сидорова'} />}
          {state === 'thinking' && <KipiMessage state="thinking" text="Ищу" />}
          {state === 'notfound' && <KipiMessage state="error" text="Не нашёл никого с таким именем в вашей команде. Проверьте написание" />}
          {state === 'reply' && <KipiMessage text={`Нашёл: ${person.name}, ${person.role.toLowerCase()}. Итог ноября — ${person.completion}%.`} />}
        </div>
        <div className={panel.chips}>{(employee ? ownQuestions : managerQuestions).map(q => <Chip size="sm" key={q}>{q}</Chip>)}</div>
        <InputField readOnly type="default-with-button" aria-label="Вопрос Кипи" placeholder={employee ? 'Спросите Кипи…' : 'Спросите Кипи или найдите сотрудника…'} buttonText={<span aria-label="Отправить"><Icon name="send" /></span>} />
      </section>
      <section className={s.summary}>
        <h2 className="ui-title-1-semibold">{employee ? 'Моя матрица' : 'Ждёт вашего решения'}</h2>
        {noTasks || unavailable ? <div className={s.notice}>
          <KipiAvatar size={96} state={noTasks ? 'success' : 'error'} />
          <strong>{noTasks ? 'Всё разобрано. Задач на решение нет' : 'Не удалось загрузить данные'}</strong>
          {unavailable && <><p>1С сейчас не отвечает. Попробуйте ещё раз через минуту</p><Button>Повторить</Button></>}
        </div> : !employee && <div className={s.tiles}>{tiles.map(([label, value, sub]) =>
          <DashboardInfo key={label} label={label} value={value} change={sub} labelIcon={false} changeIcon={false} changeTone="neutral" featureIcon={false} action={{ 'aria-label': label }} />
        )}</div>}
        {!unavailable && <div className={panel.card}><strong>Моя матрица — выполнение 74%</strong><KpiStatus status="progress" /><Link size="sm">Ваши задачи не отправлены</Link></div>}
      </section>
    </main>
  </div>
}


