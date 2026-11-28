import { useEffect, useState } from 'react'
import { screens } from './screens/registry'
import type { ScreenEntry } from './screens/types'

function readRoute() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/' || path === '/screens/login') return { slug: 'login', state: 'default' }
  const match = path.match(/^\/screens\/([^/]+)$/)
  return { slug: match?.[1] ?? 'login', state: new URLSearchParams(window.location.search).get('state') ?? 'default' }
}

function findScreen(slug: string) {
  return screens.find(screen => screen.slug === slug)
}

function navigate(slug: string, state = 'default') {
  const path = slug === 'login' ? '/screens/login' : `/screens/${slug}`
  const query = state === 'default' ? '' : `?state=${encodeURIComponent(state)}`
  window.history.pushState({}, '', path + query)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

function getActionText(target: HTMLElement) {
  const control = target.closest('button, a, [role="button"]')
  return control?.textContent?.replace(/\s+/g, ' ').trim() ?? ''
}

function Platform() {
  const [route, setRoute] = useState(readRoute)
  const [authenticated, setAuthenticated] = useState(false)

  useEffect(() => {
    const syncRoute = () => setRoute(readRoute())
    window.addEventListener('popstate', syncRoute)
    return () => window.removeEventListener('popstate', syncRoute)
  }, [])

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof HTMLElement)) return
      const text = getActionText(target)
      if (!text) return

      if (route.slug === 'login' && text.includes('Войти')) {
        event.preventDefault()
        setAuthenticated(true)
        navigate('kipi')
        return
      }
      if (text.includes('Забыли пароль')) {
        event.preventDefault()
        navigate('login', 'recovery')
        return
      }
      if (text === 'Выйти') {
        event.preventDefault()
        setAuthenticated(false)
        navigate('login')
        return
      }

      const directRoutes: Array<[string, string]> = [
        ['Ассистент Кипи', 'kipi'],
        ['Моя матрица', 'my-matrix'],
        ['Сотрудники', 'team'],
        ['Задачи', 'tasks'],
        ['Уведомления', 'notifications'],
      ]
      const direct = directRoutes.find(([label]) => text.includes(label))
      if (direct) {
        event.preventDefault()
        if (!authenticated && direct[1] !== 'kipi') return
        navigate(direct[1])
        return
      }

      if (text.includes('Открыть Кипи') || text.includes('Найди сотрудника') || text.includes('Кто в команде') || text.includes('Как считается')) {
        event.preventDefault()
        navigate('kipi', text.includes('Найди') ? 'reply' : 'default')
        return
      }
      if (text.includes('Создать задачу')) {
        event.preventDefault()
        navigate('task-form')
        return
      }
      if (text.includes('Отклонить')) {
        event.preventDefault()
        navigate('tasks', 'reject')
        return
      }
      if (text.includes('Согласовать')) {
        event.preventDefault()
        navigate('task-card', 'completed')
      }
    }

    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [authenticated, route.slug])

  const screen = findScreen(route.slug) ?? findScreen('login') as ScreenEntry
  const state = screen.states[route.state] ? route.state : 'default'
  if (route.slug !== 'login' && !authenticated) {
    navigate('login')
    return null
  }
  return screen.render(state)
}

export default function App() {
  return <Platform />
}
