import clsx from 'clsx'
import * as s from '../../../app/styles/app.css'
import type { TreeNode } from '../algorithms/types'

type TreeVisualizerProps = {
  root: TreeNode | null
  visitedValues?: number[]
  activeValue?: number
  insertedValue?: number
}

type LayoutNode = {
  id: string
  value: number
  x: number
  y: number
  depth: number
}

type LayoutEdge = {
  id: string
  fromX: number
  fromY: number
  toX: number
  toY: number
}

const NODE_RADIUS = 18
const H_PADDING = 56
const V_PADDING = 44
const X_GAP = 72
const Y_GAP = 92

function countNodes(root: TreeNode | null): number {
  if (root === null) return 0
  return 1 + countNodes(root.left) + countNodes(root.right)
}

function getMaxDepth(root: TreeNode | null): number {
  if (root === null) return 0
  return 1 + Math.max(getMaxDepth(root.left), getMaxDepth(root.right))
}

function createLayout(root: TreeNode | null) {
  if (root === null) {
    return {
      nodes: [] as LayoutNode[],
      edges: [] as LayoutEdge[],
      width: 640,
      height: 280,
    }
  }

  const nodeCount = countNodes(root)
  const maxDepth = getMaxDepth(root)
  const slotCount = Math.max(nodeCount - 1, 1)
  const width = H_PADDING * 2 + slotCount * X_GAP
  const height = V_PADDING * 2 + Math.max(maxDepth - 1, 0) * Y_GAP

  let cursor = 0
  const indexMap = new WeakMap<TreeNode, number>()
  const nodes: LayoutNode[] = []
  const edges: LayoutEdge[] = []

  function assignInOrder(node: TreeNode | null) {
    if (node === null) return
    assignInOrder(node.left)
    indexMap.set(node, cursor)
    cursor += 1
    assignInOrder(node.right)
  }

  function build(node: TreeNode | null, depth: number, parent?: LayoutNode) {
    if (node === null) return

    const index = indexMap.get(node)
    if (index === undefined) return

    const x = H_PADDING + index * X_GAP
    const y = V_PADDING + depth * Y_GAP
    const current: LayoutNode = {
      id: `${node.value}-${depth}-${index}`,
      value: node.value,
      x,
      y,
      depth,
    }

    nodes.push(current)
    if (parent) {
      edges.push({
        id: `${parent.id}-${current.id}`,
        fromX: parent.x,
        fromY: parent.y,
        toX: current.x,
        toY: current.y,
      })
    }

    build(node.left, depth + 1, current)
    build(node.right, depth + 1, current)
  }

  assignInOrder(root)
  build(root, 0)
  return { nodes, edges, width, height }
}

export function TreeVisualizer({ root, visitedValues = [], activeValue, insertedValue }: TreeVisualizerProps) {
  const { nodes, edges, width, height } = createLayout(root)
  const visitedSet = new Set(visitedValues)

  if (root === null) {
    return (
      <div className={s.messageCard}>
        <p className={s.messageLabel}>Tree</p>
        <p>Empty tree.</p>
      </div>
    )
  }

  return (
    <div className={s.treeCanvasWrap}>
      <svg className={s.treeCanvas} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMin meet">
        {edges.map((edge) => (
          <line
            key={edge.id}
            x1={edge.fromX}
            y1={edge.fromY}
            x2={edge.toX}
            y2={edge.toY}
            className={s.treeEdge}
          />
        ))}

        {nodes.map((node) => (
          <g key={node.id}>
            {(() => {
              const isInserted = insertedValue !== undefined && node.value === insertedValue
              const isActive = activeValue !== undefined && node.value === activeValue
              const isVisited = visitedSet.has(node.value)
              const className = clsx(
                node.depth === 0 ? s.treeNodeRoot : s.treeNode,
                isVisited && s.treeNodeVisited,
                isActive && s.treeNodeActive,
                isInserted && s.treeNodeInserted,
              )

              return <circle cx={node.x} cy={node.y} r={NODE_RADIUS} className={className} />
            })()}
            <text x={node.x} y={node.y} className={s.treeNodeText}>
              {node.value}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}
