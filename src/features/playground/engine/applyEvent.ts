import type { StepEvent } from './types'

export function applyEvent(array: number[], event: StepEvent): number[] {
  if (event.kind !== 'swap' && event.kind !== 'set') {
    return array
  }

  const next = array.slice()

  if (event.kind === 'swap') {
    const [a, b] = event.indices
    if (a === undefined || b === undefined) return next
    const temp = next[a]
    next[a] = next[b]
    next[b] = temp
    return next
  }

  const [index] = event.indices
  if (index === undefined || event.meta?.value === undefined) return next
  next[index] = event.meta.value
  return next
}
