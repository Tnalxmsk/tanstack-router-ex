import type { TreeAlgoId } from '../algorithms/registry'
import type { TreeNode } from '../algorithms/types'
import { cloneTree } from '../input/sampleTree'
import type { DfsTraversalOrder, TreePlaybackFrame, TreeStepEvent } from './types'

type BuildPlaybackOptions = {
  dfsOrder?: DfsTraversalOrder
}

const DFS_VISIT_LINES: Record<DfsTraversalOrder, number> = {
  preOrder: 7,
  inOrder: 19,
  postOrder: 32,
}

const DFS_DONE_LINES: Record<DfsTraversalOrder, number> = {
  preOrder: 12,
  inOrder: 24,
  postOrder: 37,
}

const BFS_VISIT_LINE = 14
const BFS_DONE_LINE = 20

const BST_COMPARE_LINE = 9
const BST_INSERT_LEFT_LINE = 11
const BST_INSERT_RIGHT_LINE = 18
const BST_INSERT_ROOT_LINE = 5
const BST_DONE_LINE = 25

function pushFrame(
  frames: TreePlaybackFrame[],
  root: TreeNode | null,
  visitedValues: number[],
  event?: TreeStepEvent,
  insertedValue?: number,
) {
  frames.push({
    root: cloneTree(root),
    event,
    visitedValues: visitedValues.slice(),
    insertedValue,
  })
}

function collectPreOrder(root: TreeNode | null): number[] {
  const values: number[] = []

  function traverse(node: TreeNode | null) {
    if (node === null) return
    values.push(node.value)
    traverse(node.left)
    traverse(node.right)
  }

  traverse(root)
  return values
}

function collectInOrder(root: TreeNode | null): number[] {
  const values: number[] = []

  function traverse(node: TreeNode | null) {
    if (node === null) return
    traverse(node.left)
    values.push(node.value)
    traverse(node.right)
  }

  traverse(root)
  return values
}

function collectPostOrder(root: TreeNode | null): number[] {
  const values: number[] = []

  function traverse(node: TreeNode | null) {
    if (node === null) return
    traverse(node.left)
    traverse(node.right)
    values.push(node.value)
  }

  traverse(root)
  return values
}

function collectLevelOrder(root: TreeNode | null): number[] {
  if (root === null) return []
  const values: number[] = []
  const queue: TreeNode[] = [root]
  let head = 0

  while (head < queue.length) {
    const node = queue[head]
    head += 1
    values.push(node.value)
    if (node.left) queue.push(node.left)
    if (node.right) queue.push(node.right)
  }
  return values
}

function createTraversalPlayback(
  root: TreeNode | null,
  order: number[],
  label: string,
  visitLine: number,
  doneLine: number,
): TreePlaybackFrame[] {
  const frames: TreePlaybackFrame[] = []
  const visited: number[] = []
  pushFrame(frames, root, visited)

  for (const value of order) {
    visited.push(value)
    pushFrame(frames, root, visited, {
      kind: 'visit',
      nodeValue: value,
      message: `Visit ${value} (${label})`,
      line: visitLine,
    })
  }

  pushFrame(frames, root, visited, {
    kind: 'done',
    message: `${label} traversal completed`,
    line: doneLine,
  })
  return frames
}

function createInsertPlayback(root: TreeNode | null, insertValue: number): TreePlaybackFrame[] {
  const frames: TreePlaybackFrame[] = []
  const workingRoot = cloneTree(root)
  const visited: number[] = []
  pushFrame(frames, workingRoot, visited)

  if (workingRoot === null) {
    const next: TreeNode = { value: insertValue, left: null, right: null }
    pushFrame(
      frames,
      next,
      visited,
      { kind: 'insert', nodeValue: insertValue, message: `Insert ${insertValue} as root`, line: BST_INSERT_ROOT_LINE },
      insertValue,
    )
    pushFrame(
      frames,
      next,
      visited,
      { kind: 'done', message: 'BST insertion completed', line: BST_DONE_LINE },
      insertValue,
    )
    return frames
  }

  let current: TreeNode = workingRoot

  while (true) {
    visited.push(current.value)
    pushFrame(frames, workingRoot, visited, {
      kind: 'visit',
      nodeValue: current.value,
      message: `Compare with ${current.value}`,
      line: BST_COMPARE_LINE,
    })

    if (insertValue < current.value) {
      if (current.left === null) {
        current.left = { value: insertValue, left: null, right: null }
        pushFrame(
          frames,
          workingRoot,
          visited,
          {
            kind: 'insert',
            nodeValue: insertValue,
            message: `Insert ${insertValue} to left of ${current.value}`,
            line: BST_INSERT_LEFT_LINE,
          },
          insertValue,
        )
        break
      }
      current = current.left
      continue
    }

    if (current.right === null) {
      current.right = { value: insertValue, left: null, right: null }
      pushFrame(
        frames,
        workingRoot,
        visited,
        {
          kind: 'insert',
          nodeValue: insertValue,
          message: `Insert ${insertValue} to right of ${current.value}`,
          line: BST_INSERT_RIGHT_LINE,
        },
        insertValue,
      )
      break
    }
    current = current.right
  }

  pushFrame(
    frames,
    workingRoot,
    visited,
    {
      kind: 'done',
      message: 'BST insertion completed',
      line: BST_DONE_LINE,
    },
    insertValue,
  )
  return frames
}

function createDfsPlayback(root: TreeNode | null, dfsOrder: DfsTraversalOrder): TreePlaybackFrame[] {
  if (dfsOrder === 'inOrder') {
    return createTraversalPlayback(
      root,
      collectInOrder(root),
      'DFS in-order',
      DFS_VISIT_LINES.inOrder,
      DFS_DONE_LINES.inOrder,
    )
  }
  if (dfsOrder === 'postOrder') {
    return createTraversalPlayback(
      root,
      collectPostOrder(root),
      'DFS post-order',
      DFS_VISIT_LINES.postOrder,
      DFS_DONE_LINES.postOrder,
    )
  }
  return createTraversalPlayback(
    root,
    collectPreOrder(root),
    'DFS pre-order',
    DFS_VISIT_LINES.preOrder,
    DFS_DONE_LINES.preOrder,
  )
}

export function buildTreePlaybackFrames(
  algoId: TreeAlgoId,
  root: TreeNode | null,
  insertValue: number,
  options: BuildPlaybackOptions = {},
): TreePlaybackFrame[] {
  if (algoId === 'treeDfs') {
    return createDfsPlayback(root, options.dfsOrder ?? 'preOrder')
  }
  if (algoId === 'treeBfs') {
    return createTraversalPlayback(root, collectLevelOrder(root), 'BFS level-order', BFS_VISIT_LINE, BFS_DONE_LINE)
  }
  return createInsertPlayback(root, insertValue)
}

