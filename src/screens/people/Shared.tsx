import type { ReactNode } from 'react'
import { Button, KipiAvatar, KipiLauncher, NavDot, Sidebar } from '../../components'
import type { TaskStatusStatus } from '../../components'

const nav = [
  { value: 'assistant', label: 'Ассистент Кипи', icon: 'ai' },
  { value: 'matrix', label: 'Моя матрица', icon: 'pie-chart' },
  { value: 'team', label: 'Сотрудники', icon: 'users' },
  { value: 'tasks', label: 'Задачи', icon: 'list', badge: <NavDot /> },
]

export function Shell({ active, children, employee = false }: { active: string; employee?: boolean; children: ReactNode }) {
  return <div className="people-screen">
    <div className="people-rail"><Sidebar state={active === 'tasks' ? 'expanded' : 'collapsed-compact'} title="KPI" subtitle="" cta={false}
      sections={[{ items: employee ? nav.filter(item => item.value === 'matrix' || item.value === 'assistant') : nav }]} value={active} themes={false} showProfile profile={{ name: 'Андрей Смирнов', initials: 'АС' }}
      bottomItems={[{ value: 'notifications', icon: 'notification', label: 'Уведомления', badge: <NavDot /> }]} /></div>
    {children}
    <KipiLauncher className="people-launcher" />
  </div>
}

export function Notice({ title, detail, error, retry }: { title?: string; detail?: string; error?: boolean; retry?: () => void }) {
  return <div className="people-notice" role="status"><KipiAvatar size={96} state={error ? 'error' : 'idle'} />
    {title && <h2>{title}</h2>}{error && <h2>Не удалось загрузить данные</h2>}
    <p>{error ? '1С сейчас не отвечает. Попробуйте ещё раз через минуту' : detail}</p>
    {error && <Button type="secondary" onClick={retry}>Повторить</Button>}
  </div>
}

export const tasks: { title: string; status: TaskStatusStatus; meta: string }[] = [
  { title: 'Ввести 5 новых торговых точек в Заречном районе', status: 'on-approval', meta: 'план 25 · отправлена 3 ноября' },
  { title: 'Провести дегустацию в 3 магазинах сети', status: 'on-approval', meta: 'план 25 · отправлена 4 ноября' },
  { title: 'Провести дегустацию в 3 магазинах сети', status: 'in-progress', meta: 'план 25 · отправлена 4 ноября' },
  { title: 'Выкладка новинки в 10 точках', status: 'done', meta: 'план 50 · факт 50' },
]


