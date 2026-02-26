import { Link, createRoute } from '@tanstack/react-router'
import * as s from '../../app/styles/app.css'
import { treeRegistryList } from '../../features/tree/algorithms/registry'
import { rootRoute } from '../__root'

export const treeIndexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tree',
  component: TreeIndexPage,
})

function TreeIndexPage() {
  return (
    <section className={s.sortingListPage}>
      <h2 className={s.pageTitle}>Tree Algorithms</h2>
      <p className={s.pageSubtitle}>트리 알고리즘 골격입니다. 알고리즘 구현을 붙이면 즉시 확장됩니다.</p>
      <div className={s.algoCardGrid}>
        {treeRegistryList.map((algo) => (
          <Link key={algo.id} to="/tree/$algo" params={{ algo: algo.id }} className={s.algoCard}>
            <h3>{algo.name}</h3>
            <p>{algo.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

