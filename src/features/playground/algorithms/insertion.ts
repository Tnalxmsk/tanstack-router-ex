import type { StepEvent } from '../engine/types'

export function generateInsertionEvents(input: number[]): StepEvent[] {
  const events: StepEvent[] = []
  const arr = input.slice()

  for (let i = 1; i < arr.length; i += 1) {
    events.push({
      kind: 'mark',
      indices: [i],
      meta: { i },
      message: `i=${i} 위치부터 왼쪽으로 삽입합니다.`,
      line: 2,
    })

    let j = i
    while (j > 0) {
      events.push({
        kind: 'compare',
        indices: [j - 1, j],
        meta: { i, j },
        message: `a[${j - 1}] 와 a[${j}]를 비교합니다.`,
        line: 5,
      })

      if (arr[j - 1] <= arr[j]) {
        events.push({
          kind: 'mark',
          indices: [j - 1, j],
          meta: { i, j },
          message: '이미 정렬 순서를 만족합니다.',
          line: 6,
        })
        break
      }

      const temp = arr[j]
      arr[j] = arr[j - 1]
      arr[j - 1] = temp
      events.push({
        kind: 'swap',
        indices: [j - 1, j],
        meta: { i, j },
        message: `${j - 1}, ${j} 인덱스를 교환합니다.`,
        line: 8,
      })
      j -= 1
    }
  }

  events.push({
    kind: 'done',
    indices: [],
    message: 'Insertion Sort 완료',
    line: 11,
  })
  return events
}

export const insertionCode = [
  'function insertionSort(a) {',
  '  for (let i = 1; i < a.length; i++) {',
  '    let j = i',
  '    while (j > 0) {',
  '      if (a[j - 1] <= a[j]) break',
  '      swap(a, j - 1, j)',
  '      j--',
  '    }',
  '  }',
  '}',
]
