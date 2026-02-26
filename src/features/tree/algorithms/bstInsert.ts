import type { TreeNode } from './types'

export const bstInsertCode = [
  'type TreeNode = { value: number; left: TreeNode | null; right: TreeNode | null }',
  '',
  'export function insertBst(root: TreeNode | null, value: number): TreeNode {',
  '  const newNode: TreeNode = { value, left: null, right: null }',
  '  if (root === null) return newNode',
  '',
  '  let current: TreeNode = root',
  '  while (true) {',
  '    if (value < current.value) {',
  '      if (current.left === null) {',
  '        current.left = newNode',
  '        break',
  '      }',
  '      current = current.left',
  '      continue',
  '    }',
  '',
  '    if (current.right === null) {',
  '      current.right = newNode',
  '      break',
  '    }',
  '    current = current.right',
  '  }',
  '',
  '  return root',
  '}',
]

export function insertBst(root: TreeNode | null, value: number): TreeNode {
  const newNode: TreeNode = { value, left: null, right: null }

  if (root === null) {
    return newNode
  }

  let current: TreeNode = root

  while (true) {
    if (value < current.value) {
      if (current.left === null) {
        current.left = newNode
        break
      }
      current = current.left
      continue
    }

    if (current.right === null) {
      current.right = newNode
      break
    }
    current = current.right
  }

  return root
}

