import { createRoute, notFound } from '@tanstack/react-router'
import { PlaygroundShell } from '../../features/playground/ui/PlaygroundShell'
import { isAlgoId } from '../../features/playground/algorithms/registry'
import { rootRoute } from '../__root'

export const sortingAlgoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sorting/$algo',
  beforeLoad: ({ params }) => {
    if (!isAlgoId(params.algo)) {
      throw notFound()
    }
  },
  component: SortingAlgoPage,
})

function SortingAlgoPage() {
  const { algo } = sortingAlgoRoute.useParams()
  if (!isAlgoId(algo)) {
    return null
  }
  return <PlaygroundShell algoId={algo} />
}
