import { useSyncExternalStore } from 'react'

export interface ApprovalTask {
  id: string
  employeeId: string
  employeeName: string
  title: string
  plan: number
  status: 'on-approval' | 'in-progress' | 'rejected'
  reason?: string
}

const seed: ApprovalTask[] = [
  { id: 'task-1', employeeId: 'e1', employeeName: 'Пётр Сидоров', title: 'Ввести 5 новых торговых точек в Заречном районе', plan: 25, status: 'on-approval' },
  { id: 'task-2', employeeId: 'e1', employeeName: 'Пётр Сидоров', title: 'Провести дегустацию в 3 магазинах сети', plan: 25, status: 'on-approval' },
  { id: 'task-3', employeeId: 'e2', employeeName: 'Мария Белова', title: 'Обновить ценники в 12 точках после переоценки', plan: 30, status: 'on-approval' },
]
let tasks = seed
let reasonLog: ApprovalTask[] = []
const listeners = new Set<() => void>()
const notify = () => listeners.forEach(listener => listener())
export const approvalStore = {
  subscribe(listener: () => void) { listeners.add(listener); return () => listeners.delete(listener) },
  snapshot: () => tasks,
  decide(id: string, decision: 'approve' | 'reject', reason = '') {
    if (decision === 'reject' && !reason.trim()) throw new Error('Укажите причину отклонения')
    tasks = tasks.map(task => task.id === id ? { ...task, status: decision === 'approve' ? 'in-progress' : 'rejected', reason: reason.trim() || undefined } : task)
    reasonLog = tasks.filter(task => task.id === id)
    notify()
  },
  reset() { tasks = seed.map(task => ({ ...task })); reasonLog = []; notify() },
  lastDecision: () => reasonLog[0],
}
export function useApprovalTasks() { return useSyncExternalStore(approvalStore.subscribe, approvalStore.snapshot, approvalStore.snapshot) }

