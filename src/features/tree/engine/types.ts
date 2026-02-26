import type { TreeNode } from '../algorithms/types'

export type TreeStepEventKind = 'visit' | 'insert' | 'done'
export type DfsTraversalOrder = 'preOrder' | 'inOrder' | 'postOrder'

export type TreeStepEvent = {
  kind: TreeStepEventKind
  nodeValue?: number
  message: string
  line: number
}

export type TreePlaybackFrame = {
  root: TreeNode | null
  event?: TreeStepEvent
  visitedValues: number[]
  insertedValue?: number
}
