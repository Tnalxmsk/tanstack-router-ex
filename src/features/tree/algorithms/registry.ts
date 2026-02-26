import { bstInsertCode, insertBst } from './bstInsert'
import { levelOrder, treeBfsCode } from './treeBfs'
import { inOrder, postOrder, preOrder, treeDfsCode } from './treeDfs'
import type { TreeAlgo, TreeMutationFns, TreeTraversalFns } from './types'

type TreeAlgoRegistryEntry = TreeAlgo & {
  traversal?: TreeTraversalFns
  mutation?: TreeMutationFns
}

export const treeAlgoRegistry = {
  bstInsert: {
    id: 'bstInsert',
    name: 'BST Insert',
    description: 'Binary Search Tree 삽입',
    code: bstInsertCode,
    mutation: {
      insert: insertBst,
    },
  },
  treeDfs: {
    id: 'treeDfs',
    name: 'Tree DFS',
    description: 'Preorder / Inorder / Postorder 순회',
    code: treeDfsCode,
    traversal: {
      preOrder,
      inOrder,
      postOrder,
    },
  },
  treeBfs: {
    id: 'treeBfs',
    name: 'Tree BFS',
    description: 'Level-order 순회',
    code: treeBfsCode,
    traversal: {
      levelOrder,
    },
  },
} as const satisfies Record<string, TreeAlgoRegistryEntry>

export type TreeAlgoId = keyof typeof treeAlgoRegistry

export function isTreeAlgoId(value: string): value is TreeAlgoId {
  return value in treeAlgoRegistry
}

export const treeRegistryList = Object.values(treeAlgoRegistry)

