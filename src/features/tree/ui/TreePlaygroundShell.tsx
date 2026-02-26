import { Link } from '@tanstack/react-router'
import clsx from 'clsx'
import { useEffect, useMemo, useState } from 'react'
import * as s from '../../../app/styles/app.css'
import { CodeView } from '../../playground/ui/CodeView'
import { treeAlgoRegistry, treeRegistryList, type TreeAlgoId } from '../algorithms/registry'
import { buildTreePlaybackFrames } from '../engine/buildPlayback'
import type { DfsTraversalOrder, TreePlaybackFrame } from '../engine/types'
import { buildSampleTree, SAMPLE_INSERT_VALUE, SAMPLE_TREE_VALUES } from '../input/sampleTree'
import { TreeVisualizer } from './TreeVisualizer'

type TreePlaygroundShellProps = {
  algoId: TreeAlgoId
}

type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'done'

const DEFAULT_SPEED = 1
const MIN_SPEED = 0.5
const MAX_SPEED = 4
const DFS_ORDER_LABEL: Record<DfsTraversalOrder, string> = {
  preOrder: 'Pre-order',
  inOrder: 'In-order',
  postOrder: 'Post-order',
}

function getStepIntervalMs(speed: number) {
  const normalized = Math.max(MIN_SPEED, Math.min(MAX_SPEED, speed))
  return Math.max(80, Math.floor(680 / normalized))
}

export function TreePlaygroundShell({ algoId }: TreePlaygroundShellProps) {
  const algoMeta = treeAlgoRegistry[algoId]
  const sampleRoot = useMemo(() => buildSampleTree(), [])
  const [dfsOrder, setDfsOrder] = useState<DfsTraversalOrder>('preOrder')
  const frames = useMemo(
    () => buildTreePlaybackFrames(algoId, sampleRoot, SAMPLE_INSERT_VALUE, { dfsOrder }),
    [algoId, sampleRoot, dfsOrder],
  )
  const [frameIndex, setFrameIndex] = useState(0)
  const [status, setStatus] = useState<PlaybackStatus>('idle')
  const [speed, setSpeed] = useState(DEFAULT_SPEED)

  useEffect(() => {
    setFrameIndex(0)
    setStatus('idle')
  }, [algoId])

  useEffect(() => {
    setFrameIndex(0)
    setStatus('idle')
  }, [dfsOrder])

  useEffect(() => {
    if (status !== 'playing') return

    const timer = window.setInterval(() => {
      setFrameIndex((current) => {
        if (current >= frames.length - 1) {
          window.clearInterval(timer)
          setStatus('done')
          return current
        }
        return current + 1
      })
    }, getStepIntervalMs(speed))

    return () => window.clearInterval(timer)
  }, [status, frames.length, speed])

  const currentFrame: TreePlaybackFrame = frames[frameIndex] ?? frames[0]
  const currentEvent = currentFrame?.event
  const isAtEnd = frameIndex >= frames.length - 1

  function togglePlay() {
    if (status === 'playing') {
      setStatus('paused')
      return
    }

    if (isAtEnd) {
      setFrameIndex(0)
      setStatus('playing')
      return
    }

    setStatus('playing')
  }

  function stepForward() {
    setFrameIndex((current) => {
      if (current >= frames.length - 1) {
        setStatus('done')
        return current
      }
      const next = current + 1
      if (next >= frames.length - 1) {
        setStatus('done')
      } else if (status === 'idle') {
        setStatus('paused')
      }
      return next
    })
  }

  function resetPlayback() {
    setFrameIndex(0)
    setStatus('idle')
  }

  const executionLines = useMemo(() => {
    const visited = currentFrame?.visitedValues ?? []
    const current = currentEvent?.nodeValue ?? '-'
    const inserted = currentFrame?.insertedValue ?? '-'
    return [
      `Input (BST build order): [${SAMPLE_TREE_VALUES.join(', ')}]`,
      `Insert value: ${SAMPLE_INSERT_VALUE}`,
      `DFS order: ${algoId === 'treeDfs' ? DFS_ORDER_LABEL[dfsOrder] : '-'}`,
      `Visited sequence: [${visited.join(', ')}]`,
      `Current node: ${current}`,
      `Inserted node: ${inserted}`,
      `Status: ${status}`,
    ]
  }, [algoId, currentFrame, currentEvent, dfsOrder, status])

  return (
    <div className={s.playgroundPage}>
      <section className={clsx(s.panel, s.playgroundHeader)}>
        <div>
          <p className={s.eyebrow}>Tree Playground</p>
          <h2>{algoMeta.name}</h2>
          <p>{algoMeta.description}</p>
          <p className={s.muted}>Sample input is fixed so you can compare outputs quickly.</p>
        </div>
        <div className={s.algoSwitch}>
          {treeRegistryList.map((algo) => (
            <Link
              key={algo.id}
              to="/tree/$algo"
              params={{ algo: algo.id }}
              className={s.pill({ active: algo.id === algoId })}
            >
              {algo.name}
            </Link>
          ))}
        </div>
      </section>

      <section className={s.playgroundGrid}>
        <CodeView lines={algoMeta.code} activeLine={currentEvent?.line} />

        <section className={clsx(s.panel, s.canvasPanel)}>
          <h3>Visualizer</h3>
          <TreeVisualizer
            root={currentFrame?.root ?? null}
            visitedValues={currentFrame?.visitedValues}
            activeValue={currentEvent?.nodeValue}
            insertedValue={currentFrame?.insertedValue}
          />
          <div className={s.messageCard}>
            <p className={s.messageLabel}>Execution Result</p>
            <pre className={s.codeBlock}>{executionLines.join('\n')}</pre>
          </div>
        </section>

        <section className={clsx(s.panel, s.inspectorPanel)}>
          <h3>Inspector</h3>
          <div className={s.messageCard}>
            <p className={s.messageLabel}>Input Model</p>
            <p>Values: [{SAMPLE_TREE_VALUES.join(', ')}]</p>
            <p>Root: {sampleRoot?.value ?? '-'}</p>
            <p>Insert test value: {SAMPLE_INSERT_VALUE}</p>
            <p>
              Progress: {frameIndex} / {Math.max(0, frames.length - 1)}
            </p>
            <p>Event: {currentEvent?.message ?? 'Ready'}</p>
          </div>
        </section>
      </section>

      <section className={clsx(s.panel, s.controlBar)}>
        <div className={s.controlRow}>
          <button onClick={togglePlay} className={s.button({ tone: 'primary' })}>
            {status === 'playing' ? 'Pause' : 'Play'}
          </button>
          <button onClick={stepForward} className={s.button()} disabled={isAtEnd}>
            Step
          </button>
          <button onClick={resetPlayback} className={s.button()}>
            Reset
          </button>
        </div>
        <div className={s.controlRow}>
          <label className={s.inlineLabel}>
            Speed
            <input
              type="range"
              min={MIN_SPEED}
              max={MAX_SPEED}
              step={0.25}
              value={speed}
              onChange={(event) => setSpeed(Number(event.target.value))}
            />
            <span>{speed.toFixed(2)}x</span>
          </label>
          {algoId === 'treeDfs' && (
            <label className={s.inlineLabel}>
              DFS
              <select
                value={dfsOrder}
                onChange={(event) => setDfsOrder(event.target.value as DfsTraversalOrder)}
              >
                <option value="preOrder">Pre-order</option>
                <option value="inOrder">In-order</option>
                <option value="postOrder">Post-order</option>
              </select>
            </label>
          )}
        </div>
      </section>
    </div>
  )
}
