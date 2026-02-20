import type { StepEvent } from '../engine/types'

export function generateQuickEvents(input: number[]): StepEvent[] {
  const events: StepEvent[] = []
  const arr = input.slice()

  function partition(l: number, r: number): number {
    const pivotIndex = r
    const pivot = arr[pivotIndex]
    events.push({
      kind: 'range',
      indices: [],
      meta: { l, r, pivot: pivotIndex },
      message: `분할 구간 [${l}, ${r}]`,
      line: 2,
    })
    events.push({
      kind: 'mark',
      indices: [pivotIndex],
      meta: { l, r, pivot: pivotIndex },
      message: `pivot = a[${pivotIndex}] (${pivot})`,
      line: 3,
    })

    let i = l - 1
    for (let j = l; j < r; j += 1) {
      events.push({
        kind: 'compare',
        indices: [j, pivotIndex],
        meta: { i, j, pivot: pivotIndex, l, r },
        message: `a[${j}] 와 pivot 비교`,
        line: 6,
      })

      if (arr[j] <= pivot) {
        i += 1
        if (i !== j) {
          const temp = arr[i]
          arr[i] = arr[j]
          arr[j] = temp
          events.push({
            kind: 'swap',
            indices: [i, j],
            meta: { i, j, pivot: pivotIndex, l, r },
            message: `pivot 이하 값을 왼쪽으로 이동`,
            line: 9,
          })
        }
      }
    }

    const p = i + 1
    if (p !== r) {
      const temp = arr[p]
      arr[p] = arr[r]
      arr[r] = temp
      events.push({
        kind: 'swap',
        indices: [p, r],
        meta: { i: p, j: r, pivot: p, l, r },
        message: 'pivot을 최종 위치로 이동',
        line: 13,
      })
    }
    return p
  }

  function quickSort(l: number, r: number) {
    if (l >= r) return
    const p = partition(l, r)
    quickSort(l, p - 1)
    quickSort(p + 1, r)
  }

  quickSort(0, arr.length - 1)
  events.push({
    kind: 'done',
    indices: [],
    message: 'Quick Sort 완료',
    line: 18,
  })
  return events
}

export const quickCode = [
  'function quickSort(a, l, r) {',
  '  if (l >= r) return',
  '  const pivot = a[r]',
  '  let i = l - 1',
  '  for (let j = l; j < r; j++) {',
  '    if (a[j] <= pivot) {',
  '      i++',
  '      swap(a, i, j)',
  '    }',
  '  }',
  '  swap(a, i + 1, r)',
  '  const p = i + 1',
  '  quickSort(a, l, p - 1)',
  '  quickSort(a, p + 1, r)',
  '}',
]
