import { createRoute, notFound } from '@tanstack/react-router'
import { isTreeAlgoId } from '../../features/tree/algorithms/registry'
import { TreePlaygroundShell } from '../../features/tree/ui/TreePlaygroundShell'
import { rootRoute } from '../__root'

export const treeAlgoRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tree/$algo',
  beforeLoad: ({ params }) => {
    if (!isTreeAlgoId(params.algo)) {
      throw notFound()
    }
  },
  component: TreeAlgoPage,
})

function TreeAlgoPage() {
  const { algo } = treeAlgoRoute.useParams()
  if (!isTreeAlgoId(algo)) {
    return null
  }
  return <TreePlaygroundShell algoId={algo} />
}

