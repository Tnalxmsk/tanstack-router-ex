import type { TreeNode } from '../algorithms/types'

export const SAMPLE_TREE_VALUES = [50, 30, 70, 20, 40, 60, 80]
export const SAMPLE_INSERT_VALUE = 65

function createNode(value: number): TreeNode {
  return { value, left: null, right: null }
}

function insertNode(root: TreeNode | null, value: number): TreeNode {
  if (root === null) {
    return createNode(value)
  }

  let current = root
  while (true) {
    if (value < current.value) {
      if (current.left === null) {
        current.left = createNode(value)
        return root
      }
      current = current.left
      continue
    }

    if (current.right === null) {
      current.right = createNode(value)
      return root
    }
    current = current.right
  }
}

export function buildSampleTree(values: number[] = SAMPLE_TREE_VALUES): TreeNode | null {
  let root: TreeNode | null = null
  for (const value of values) {
    root = insertNode(root, value)
  }
  return root
}

export function cloneTree(root: TreeNode | null): TreeNode | null {
  if (root === null) return null
  return {
    value: root.value,
    left: cloneTree(root.left),
    right: cloneTree(root.right),
  }
}

export function inOrderValues(root: TreeNode | null): number[] {
  if (root === null) return []
  return [...inOrderValues(root.left), root.value, ...inOrderValues(root.right)]
}

