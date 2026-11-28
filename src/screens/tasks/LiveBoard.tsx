import { useState } from 'react'
import { Button, ButtonDanger, EmployeeGroupHeader, InfoNote, InputField, KipiLauncher, Sidebar, TaskRow } from '../../components'
import { approvalStore, useApprovalTasks } from '../../data/approval'
import './tasks.css'
import './live.css'

const nav = [{ items: [{ value: 'kipi', label: 'Ассистент Кипи', icon: 'ai' }, { value: 'matrix', label: 'Моя матрица', icon: 'chart' }, { value: 'team', label: 'Сотрудники', icon: 'users' }, { value: 'tasks', label: 'Задачи', icon: 'list' }] }]

export function LiveBoard() {
  const tasks = useApprovalTasks().filter(task => task.status === 'on-approval')
  const [selected, setSelected] = useState<string | null>(null)
  const [reason, setReason] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const decide = async (decision: 'approve' | 'reject') => {
    if (!selected) return
    setBusy(true); setError('')
    try { await new Promise(resolve => setTimeout(resolve, 180)); approvalStore.decide(selected, decision, reason); setSelected(null); setReason('') }
    catch (e) { setError(e instanceof Error ? e.message : 'Не удалось сохранить решение') }
    finally { setBusy(false) }
  }
  const grouped = tasks.reduce<Record<string, typeof tasks>>((result, task) => { (result[task.employeeId] ??= []).push(task); return result }, {})
  return <div className="task-stage">
    <div className="task-sidebar"><Sidebar value="tasks" sections={nav} cta={false} subtitle="ver. 1.0" /></div>
    <div className="task-main">
      <header><h1>Задачи</h1><Button type="secondary" size="lg">Создать задачу</Button></header>
      <div className="task-tabs"><Button type="primary-light">На согласовании · {tasks.length}</Button><Button type="flat">Ждут закрытия · 3</Button></div>
      {!tasks.length ? <div className="task-feedback"><h2>Задач на согласовании нет</h2><p>Все решения по задачам приняты</p><Button type="secondary" onClick={() => approvalStore.reset()}>Вернуть демо-данные</Button></div> :
        Object.entries(grouped).map(([employeeId, rows]) => <section className="task-group" key={employeeId}>
          <EmployeeGroupHeader name={rows[0].employeeName} role="Полевой сотрудник" initials={rows[0].employeeName.split(' ').map(part => part[0]).join('')} count={rows.length + ' задачи'} />
          {rows.map(task => <TaskRow key={task.id} title={task.title} status="on-approval" meta={'план ' + task.plan + ' · отправлена 3 ноября'}
            primaryAction={{ label: 'Согласовать', onClick: () => { setSelected(task.id); setReason('') } }}
            secondaryAction={{ label: 'Отклонить', onClick: () => { setSelected(task.id); setReason('') } }} />)}
        </section>)}
      <KipiLauncher />
    </div>
    {selected && <div className="task-dialog-layer"><div className="task-dialog" role="dialog" aria-modal="true">
      <h2>Решение по задаче</h2><p>{tasks.find(task => task.id === selected)?.title}</p>
      <InputField inputLabel="Комментарий при отклонении" placeholder="Укажите причину" value={reason} onChange={event => setReason(event.target.value)} state={error ? 'danger' : undefined} inputHint={error || undefined} />
      {error && <InfoNote state="danger">{error}</InfoNote>}
      <div className="task-dialog-actions"><Button type="tertiary" onClick={() => setSelected(null)}>Отмена</Button><Button onClick={() => decide('approve')} disabled={busy}>Согласовать</Button><ButtonDanger onClick={() => decide('reject')} disabled={busy}>{busy ? 'Сохраняем…' : 'Отклонить'}</ButtonDanger></div>
    </div></div>}
  </div>
}

