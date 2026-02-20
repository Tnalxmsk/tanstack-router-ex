import { generateInsertionEvents, insertionCode } from './insertion'
import { generateMergeEvents, mergeCode } from './merge'
import { generateQuickEvents, quickCode } from './quick'

export const algoRegistry = {
  insertion: {
    id: 'insertion',
    name: 'Insertion Sort',
    description: '인접 swap 기반의 점진적 삽입 정렬',
    createEvents: generateInsertionEvents,
    code: insertionCode,
  },
  merge: {
    id: 'merge',
    name: 'Merge Sort',
    description: '분할 정복 + 병합 기반 정렬',
    createEvents: generateMergeEvents,
    code: mergeCode,
  },
  quick: {
    id: 'quick',
    name: 'Quick Sort (Lomuto)',
    description: 'Lomuto 파티션 기반 퀵 정렬',
    createEvents: generateQuickEvents,
    code: quickCode,
  },
} as const

export type AlgoId = keyof typeof algoRegistry

export function isAlgoId(value: string): value is AlgoId {
  return value in algoRegistry
}

export const registryList = Object.values(algoRegistry)
