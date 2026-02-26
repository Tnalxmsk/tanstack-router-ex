import { Link, createRoute } from '@tanstack/react-router'
import * as s from '../app/styles/app.css'
import { rootRoute } from './__root'

export const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

function HomePage() {
  return (
    <section className={s.homePage}>
      <p className={s.eyebrow}>Visualization-first lab</p>
      <h2 className={s.heroTitle}>
        알고리즘을 읽는 것이 아니라,
        <br />
        내부 동작을 눈으로 체험하는 실험실
      </h2>
      <p className={s.heroSubtitle}>
        StepEvent 표준으로 로직과 시각화를 분리하고, 동일 입력 기준으로 정렬 알고리즘의 단계를
        추적합니다.
      </p>
      <Link to="/sorting" className={s.button({ tone: 'primary' })}>
        Open Sorting Playground
      </Link>
      <Link to="/tree" className={s.button()}>
        Open Tree Playground
      </Link>
    </section>
  )
}
