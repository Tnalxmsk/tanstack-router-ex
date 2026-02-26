import type { TreeNode } from './types'

export const treeDfsCode = [
  'type TreeNode = { value: number; left: TreeNode | null; right: TreeNode | null }',
  '',
  'export function preOrder(root: TreeNode | null): number[] {',
  '  const result: number[] = []',
  '  function traverse(node: TreeNode | null) {',
  '    if (node === null) return',
  '    result.push(node.value)',
  '    traverse(node.left)',
  '    traverse(node.right)',
  '  }',
  '  traverse(root)',
  '  return result',
  '}',
  '',
  'export function inOrder(root: TreeNode | null): number[] {',
  '  const result: number[] = []',
  '  function traverse(node: TreeNode | null) {',
  '    if (node === null) return',
  '    traverse(node.left)',
  '    result.push(node.value)',
  '    traverse(node.right)',
  '  }',
  '  traverse(root)',
  '  return result',
  '}',
  '',
  'export function postOrder(root: TreeNode | null): number[] {',
  '  const result: number[] = []',
  '  function traverse(node: TreeNode | null) {',
  '    if (node === null) return',
  '    traverse(node.left)',
  '    traverse(node.right)',
  '    result.push(node.value)',
  '  }',
  '  traverse(root)',
  '  return result',
  '}',
]

export function preOrder(root: TreeNode | null): number[] {
  const result: number[] = []

  function traverse(node: TreeNode | null) {
    if (node === null) return
    result.push(node.value)
    traverse(node.left)
    traverse(node.right)
  }

  traverse(root)
  return result
}

export function inOrder(root: TreeNode | null): number[] {
  const result: number[] = []

  function traverse(node: TreeNode | null) {
    if (node === null) return
    traverse(node.left)
    result.push(node.value)
    traverse(node.right)
  }

  traverse(root)
  return result
}

export function postOrder(root: TreeNode | null): number[] {
  const result: number[] = []

  function traverse(node: TreeNode | null) {
    if (node === null) return
    traverse(node.left)
    traverse(node.right)
    result.push(node.value)
  }

  traverse(root)
  return result
}

