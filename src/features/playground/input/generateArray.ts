import type { InputConfig, InputPattern } from '../engine/types'
import { createPrng } from './prng'

const MIN_N = 10
const MAX_N = 200
const MIN_VALUE = 5
const MAX_VALUE = 1000

function clampN(n: number) {
  return Math.max(MIN_N, Math.min(MAX_N, Math.floor(n)))
}

function buildRandomArray(n: number, seed: number) {
  const random = createPrng(seed)
  return Array.from({ length: n }, () => Math.floor(MIN_VALUE + random() * (MAX_VALUE - MIN_VALUE)))
}

function applyPattern(base: number[], pattern: InputPattern, seed: number) {
  if (pattern === 'random') return base
  if (pattern === 'sorted') return base.slice().sort((a, b) => a - b)
  if (pattern === 'reversed') return base.slice().sort((a, b) => b - a)

  const random = createPrng(seed ^ 0x9e3779b9)
  const nearlySorted = base.slice().sort((a, b) => a - b)
  const swapCount = Math.max(1, Math.floor(nearlySorted.length * 0.08))
  for (let i = 0; i < swapCount; i += 1) {
    const a = Math.floor(random() * nearlySorted.length)
    const b = Math.floor(random() * nearlySorted.length)
    const temp = nearlySorted[a]
    nearlySorted[a] = nearlySorted[b]
    nearlySorted[b] = temp
  }
  return nearlySorted
}

export function normalizeInputConfig(input: InputConfig): InputConfig {
  return {
    n: clampN(input.n),
    pattern: input.pattern,
    seed: Number.isFinite(input.seed) ? Math.floor(input.seed) : 1,
  }
}

export function generateArray(input: InputConfig): number[] {
  const normalized = normalizeInputConfig(input)
  const base = buildRandomArray(normalized.n, normalized.seed)
  return applyPattern(base, normalized.pattern, normalized.seed)
}
