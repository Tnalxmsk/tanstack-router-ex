import type { StepEvent } from '../engine/types'

export function generateMergeEvents(input: number[]): StepEvent[] {
  const events: StepEvent[] = []
  const arr = input.slice()
  const buffer = new Array(arr.length).fill(0)

  function mergeSort(l: number, r: number) {
    events.push({
      kind: 'range',
      indices: [],
      meta: { l, r },
      message: `구간 [${l}, ${r}] 분할`,
      line: 2,
    })

    if (l >= r) return
    const m = Math.floor((l + r) / 2)
    mergeSort(l, m)
    mergeSort(m + 1, r)

    let i = l
    let j = m + 1
    let k = l

    while (i <= m && j <= r) {
      events.push({
        kind: 'compare',
        indices: [i, j],
        meta: { i, j, k, l, r, m },
        message: `a[${i}] 와 a[${j}] 비교`,
        line: 8,
      })
      if (arr[i] <= arr[j]) {
        buffer[k] = arr[i]
        events.push({
          kind: 'set',
          indices: [k],
          meta: { i, j, k, l, r, m, value: arr[i] },
          message: `buffer[${k}] = a[${i}]`,
          line: 10,
        })
        i += 1
      } else {
        buffer[k] = arr[j]
        events.push({
          kind: 'set',
          indices: [k],
          meta: { i, j, k, l, r, m, value: arr[j] },
          message: `buffer[${k}] = a[${j}]`,
          line: 13,
        })
        j += 1
      }
      k += 1
    }

    while (i <= m) {
      buffer[k] = arr[i]
      events.push({
        kind: 'set',
        indices: [k],
        meta: { i, k, l, r, m, value: arr[i] },
        message: `남은 왼쪽 값 복사: buffer[${k}] = a[${i}]`,
        line: 17,
      })
      i += 1
      k += 1
    }

    while (j <= r) {
      buffer[k] = arr[j]
      events.push({
        kind: 'set',
        indices: [k],
        meta: { j, k, l, r, m, value: arr[j] },
        message: `남은 오른쪽 값 복사: buffer[${k}] = a[${j}]`,
        line: 21,
      })
      j += 1
      k += 1
    }

    for (let t = l; t <= r; t += 1) {
      arr[t] = buffer[t]
      events.push({
        kind: 'set',
        indices: [t],
        meta: { l, r, m, k: t, value: arr[t] },
        message: `a[${t}] = buffer[${t}] 반영`,
        line: 25,
      })
    }
  }

  mergeSort(0, arr.length - 1)
  events.push({
    kind: 'done',
    indices: [],
    message: 'Merge Sort 완료',
    line: 28,
  })
  return events
}

export const mergeCode = [
  'function mergeSort(a, l, r) {',
  '  if (l >= r) return',
  '  const m = Math.floor((l + r) / 2)',
  '  mergeSort(a, l, m)',
  '  mergeSort(a, m + 1, r)',
  '  let i = l, j = m + 1, k = l',
  '  while (i <= m && j <= r) {',
  '    if (a[i] <= a[j]) buffer[k++] = a[i++]',
  '    else buffer[k++] = a[j++]',
  '  }',
  '  while (i <= m) buffer[k++] = a[i++]',
  '  while (j <= r) buffer[k++] = a[j++]',
  '  for (let t = l; t <= r; t++) a[t] = buffer[t]',
  '}',
]
