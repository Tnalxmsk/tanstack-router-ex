import type { TreeNode } from './types'

export const treeBfsCode = [
  'type TreeNode = { value: number; left: TreeNode | null; right: TreeNode | null }',
  '',
  'export function levelOrder(root: TreeNode | null): number[] {',
  '  if (root === null) return []',
  '',
  '  const result: number[] = []',
  '  const queue: TreeNode[] = [root]',
  '  let head = 0',
  '',
  '  while (head < queue.length) {',
  '    const node = queue[head]',
  '    head += 1',
  '',
  '    result.push(node.value)',
  '',
  '    if (node.left !== null) queue.push(node.left)',
  '    if (node.right !== null) queue.push(node.right)',
  '  }',
  '',
  '  return result',
  '}',
]

export function levelOrder(root: TreeNode | null): number[] {
  if (root === null) return []

  const result: number[] = []
  const queue: TreeNode[] = [root]
  let head = 0

  while (head < queue.length) {
    const node = queue[head]
    head += 1

    result.push(node.value)

    if (node.left !== null) queue.push(node.left)
    if (node.right !== null) queue.push(node.right)
  }

  return result
}

