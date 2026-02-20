import { useEffect } from 'react'
import { usePlayerStore } from './playerStore'

const BASE_STEP_MS = 420

export function usePlayerRunner() {
  const status = usePlayerStore((s) => s.status)
  const speed = usePlayerStore((s) => s.speed)

  useEffect(() => {
    if (status !== 'playing') return

    let rafId = 0
    let lastTime = performance.now()
    let elapsed = 0
    const stepDuration = BASE_STEP_MS / speed

    const loop = (now: number) => {
      const delta = now - lastTime
      lastTime = now
      elapsed += delta

      while (elapsed >= stepDuration) {
        elapsed -= stepDuration
        const state = usePlayerStore.getState()
        if (state.status !== 'playing') break
        state.stepForward()
        if (usePlayerStore.getState().status === 'done') break
      }

      if (usePlayerStore.getState().status === 'playing') {
        rafId = requestAnimationFrame(loop)
      }
    }

    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [speed, status])
}
