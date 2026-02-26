import { Link, Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import * as s from '../app/styles/app.css'

export const rootRoute = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <div className={s.appShell}>
      <header className={s.topNav}>
        <div className={s.topNavInner}>
          <h1 className={s.brand}>Algorithm Playground</h1>
          <nav className={s.topLinks}>
            <Link
              to="/"
              className={s.topLink({ active: false })}
              activeProps={{ className: s.topLink({ active: true }) }}
            >
              Home
            </Link>
            <Link
              to="/sorting"
              className={s.topLink({ active: false })}
              activeProps={{ className: s.topLink({ active: true }) }}
            >
              Sorting
            </Link>
            <Link
              to="/tree"
              className={s.topLink({ active: false })}
              activeProps={{ className: s.topLink({ active: true }) }}
            >
              Tree
            </Link>
          </nav>
        </div>
      </header>
      <main className={s.pageContent}>
        <Outlet />
      </main>
      <TanStackRouterDevtools />
    </div>
  )
}
