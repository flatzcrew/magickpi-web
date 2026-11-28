import type { ScreenEntry } from '../types'
import { Button, InputField, KipiAvatar, LogomarkKpi, Modal } from '../../components'
import { Home, Navigation } from './Home'
import s from './entry.module.css'

function Login({ state }: { state: string }) {
  const invalid = state === 'validation'
  const busy = state === 'sending'
  const rejected = state === 'error'
  return <main className={s.login}>
    <section className={s.welcome}>
      <KipiAvatar size={96} state="welcome" />
      <div><h1>Привет, я Кипи!</h1><p>Войди рабочей учёткой — и я покажу, что умею</p></div>
    </section>
    <section className={s.loginPanel}>
      <div className={s.form} aria-busy={busy}>
        <LogomarkKpi className={s.mark} />
        <h2 className="ui-heading-1-semibold">Авторизация</h2>
        <div className={s.fields}>
          <InputField size="xl" inputLabel="Логин" placeholder="ivanov.i" value={busy || rejected ? 'ivanov.i' : ''} readOnly state={invalid ? 'danger' : 'default'} inputHint={invalid ? 'Введите логин' : undefined} />
          <InputField size="xl" inputLabel="Пароль" htmlType="password" rightIcon="eye" value={invalid ? '' : 'password'} readOnly state={invalid || rejected ? 'danger' : 'default'} inputHint={invalid ? 'Введите пароль' : rejected ? 'Неверный логин или пароль. Проверьте раскладку и Caps Lock' : undefined} />
        </div>
        <Button type="primary-gradient" size="lg" disabled={busy}>{busy ? 'Входим…' : 'Войти'}</Button>
        <Button type="flat">Забыли пароль?</Button>
      </div>
    </section>
    {state === 'recovery' && <div className={s.backdrop}><Modal overlay={false} scroller={false} header={{ heading: 'Забыли пароль?' }} actions={{ primaryLabel: 'Понятно', secondaryLabel: null }}>
      Пароль от рабочей учётки сбрасывает отдел поддержки. Обратитесь в поддержку вашей организации.
    </Modal></div>}
  </main>
}

const serviceCopy: Record<string, [string, string, string]> = {
  default: ['Сессия закончилась', 'Войдите снова — данные не пропали', 'Войти'],
  denied: ['Нет доступа', 'Этот сотрудник больше не в вашей команде или у вас нет прав на этот раздел', 'К сотрудникам'],
  notfound: ['Страница не найдена', 'Возможно, её удалили или ссылка устарела', 'На главную'],
  offline: ['Нет связи', 'Проверьте интернет — как только связь появится, всё загрузится', 'Повторить'],
}

function Service({ state, authenticated = state !== 'default' }: { state: string; authenticated?: boolean }) {
  const [title, detail, action] = serviceCopy[state] ?? serviceCopy.default
  return <div className={s.shell}>
    {authenticated && <Navigation />}
    <main className={s.service}><div className={s.notice}>
      <KipiAvatar size={96} state={state === 'notfound' ? 'idle' : 'error'} />
      <h1 className="ui-heading-1-semibold">{title}</h1><p>{detail}</p><Button>{action}</Button>
    </div></main>
  </div>
}

export const entries: ScreenEntry[] = [
  { slug: 'login', title: 'SCR-01 · Вход', description: 'Вход с рабочей учётной записью и восстановление доступа.',
    states: { default: 'Вход', recovery: 'Восстановление пароля', validation: 'Обязательные поля', sending: 'Входим…', error: 'Ошибка входа', unavailable: 'Нет связи' },
    render: state => state === 'unavailable' ? <Service state="offline" authenticated={false} /> : <Login state={state} /> },
  { slug: 'kipi', title: 'SCR-13 · Ассистент Кипи', description: 'Чат с Кипи и сводка по задачам и матрице.',
    states: { default: 'Главная руководителя', employee: 'Главная сотрудника', thinking: 'Кипи ищет', reply: 'Ответ Кипи', notfound: 'Сотрудник не найден', empty: 'Всё разобрано', error: 'Ошибка связи с 1С' },
    render: state => <Home state={state} /> },
  { slug: 'service', title: 'SCR-15 · Служебные экраны', description: 'Восстановление работы при проблемах с доступом или связью.',
    states: { default: 'Сессия закончилась', denied: 'Нет доступа', notfound: 'Страница не найдена', offline: 'Нет связи' },
    render: state => <Service state={state} /> },
]


