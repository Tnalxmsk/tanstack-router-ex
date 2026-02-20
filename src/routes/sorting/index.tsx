import { Link, createRoute } from '@tanstack/react-router'
import * as s from '../../app/styles/app.css'
import { registryList } from '../../features/playground/algorithms/registry'
import { rootRoute } from '../__root'

export const sortingIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sorting',
  component: SortingIndexPage,
})

function SortingIndexPage() {
  return (
    <section className={s.sortingListPage}>
      <h2 className={s.pageTitle}>Sorting Algorithms</h2>
      <p className={s.pageSubtitle}>동일 StepEvent 규격으로 구성된 정렬 알고리즘 목록입니다.</p>
      <div className={s.algoCardGrid}>
        {registryList.map((algo) => (
          <Link key={algo.id} to="/sorting/$algo" params={{ algo: algo.id }} className={s.algoCard}>
            <h3>{algo.name}</h3>
            <p>{algo.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
