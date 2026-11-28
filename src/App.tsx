import { lazy, Suspense } from 'react'
import { ScreenIndex } from './screens/ScreenIndex'
import { screens, screenPath } from './screens/registry'

const Showcase = lazy(() => import('./Showcase').then(module => ({ default: module.Showcase })))

function Missing() {
  return <main className="screen-index"><h1>Страница не найдена</h1><a href="/">К списку экранов</a></main>
}

export default function App() {
  const url = new URL(window.location.href)
  const path = url.pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return <ScreenIndex />
  if (path === '/showcase') return <Suspense fallback="Загрузка…"><Showcase /></Suspense>
  const screen = screens.find(item => screenPath(item) === path)
  const state = url.searchParams.get('state') || 'default'
  if (!screen || !Object.hasOwn(screen.states, state)) return <Missing />

  return <>
    {screen.render(state)}
    <details className="screen-review"><summary>Просмотр макета · {screen.title}</summary>
      <nav aria-label="Состояния макета"><a href="/">Все экраны</a>
        {Object.entries(screen.states).map(([key, label]) =>
          <a key={key} aria-current={key === state ? 'page' : undefined}
            href={key === 'default' ? path : path + '?state=' + encodeURIComponent(key)}>{label}</a>
        )}
      </nav>
    </details>
  </>
}

