export type TreeAlgo = {
  id: string
  name: string
  description: string
  code: string[]
}

export type TreeNode = {
  value: number
  left: TreeNode | null
  right: TreeNode | null
}

export type TreeTraversalFns = {
  preOrder?: (root: TreeNode | null) => number[]
  inOrder?: (root: TreeNode | null) => number[]
  postOrder?: (root: TreeNode | null) => number[]
  levelOrder?: (root: TreeNode | null) => number[]
}

export type TreeMutationFns = {
  insert?: (root: TreeNode | null, value: number) => TreeNode
}
