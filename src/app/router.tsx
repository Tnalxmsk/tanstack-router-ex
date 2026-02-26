import { createRouter } from '@tanstack/react-router'
import { rootRoute } from '../routes/__root'
import { homeRoute } from '../routes/index'
import { sortingIndexRoute } from '../routes/sorting/index'
import { sortingAlgoRoute } from '../routes/sorting/$algo'
import { treeIndexRoute } from '../routes/tree/index'
import { treeAlgoRoute } from '../routes/tree/$algo'

const routeTree = rootRoute.addChildren([
  homeRoute,
  sortingIndexRoute,
  sortingAlgoRoute,
  treeIndexRoute,
  treeAlgoRoute,
])

export const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  defaultPreloadStaleTime: 0,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
