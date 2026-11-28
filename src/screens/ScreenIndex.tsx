import { screens, screenPath } from './registry'
import './index.css'

export function ScreenIndex() {
  return <main className="screen-index">
    <header><h1>Magic KPI — экраны</h1>
      <p>Макеты корпоративного KPI-портала. Откройте экран, чтобы посмотреть его состояния.</p>
    </header>
    <ul>{screens.map(screen => <li key={screen.slug}><a className="screen-tile" href={screenPath(screen)}>
      <h2>{screen.title}</h2><p>{screen.description}</p><small>{screenPath(screen)}</small>
    </a>
    {Object.keys(screen.states).length > 1 && <details><summary>Состояния экрана</summary>
      <nav aria-label={'Состояния: ' + screen.title}>{Object.entries(screen.states).map(([key, label]) =>
        <a key={key} href={key === 'default' ? screenPath(screen) : screenPath(screen) + '?state=' + encodeURIComponent(key)}>{label}</a>
      )}</nav>
    </details>}</li>)}</ul>
    <footer><a href="https://flatzcrew.github.io/magickpi-ds-show/">Дизайн-система в Storybook</a></footer>
  </main>
}

