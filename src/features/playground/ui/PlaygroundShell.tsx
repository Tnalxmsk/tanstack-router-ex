import { useEffect, useMemo } from 'react'
import clsx from 'clsx'
import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'
import * as s from '../../../app/styles/app.css'
import { algoRegistry, registryList, type AlgoId } from '../algorithms/registry'
import { usePlayerRunner } from '../engine/playerRunner'
import { usePlayerStore } from '../engine/playerStore'
import { CanvasVisualizer } from './CanvasVisualizer'
import { CodeView } from './CodeView'
import { ControlBar } from './ControlBar'
import { Inspector } from './Inspector'

type PlaygroundShellProps = {
  algoId: AlgoId
}

export function PlaygroundShell({ algoId }: PlaygroundShellProps) {
  const storeAlgoId = usePlayerStore((state) => state.algoId)
  const stepIndex = usePlayerStore((state) => state.stepIndex)
  const events = usePlayerStore((state) => state.events)
  const currentArray = usePlayerStore((state) => state.currentArray)
  const inputConfig = usePlayerStore((state) => state.inputConfig)
  const status = usePlayerStore((state) => state.status)
  const speed = usePlayerStore((state) => state.speed)
  const setAlgoId = usePlayerStore((state) => state.setAlgoId)
  const togglePlay = usePlayerStore((state) => state.togglePlay)
  const stepForward = usePlayerStore((state) => state.stepForward)
  const reset = usePlayerStore((state) => state.reset)
  const regenerate = usePlayerStore((state) => state.regenerate)
  const setSpeed = usePlayerStore((state) => state.setSpeed)
  const setN = usePlayerStore((state) => state.setN)
  const setSeed = usePlayerStore((state) => state.setSeed)
  const setPattern = usePlayerStore((state) => state.setPattern)

  usePlayerRunner()

  useEffect(() => {
    if (algoId !== storeAlgoId) {
      setAlgoId(algoId)
    }
  }, [algoId, setAlgoId, storeAlgoId])

  const currentEvent = stepIndex > 0 ? events[stepIndex - 1] : undefined
  const recentEvents = useMemo(() => {
    return events.slice(Math.max(0, stepIndex - 6), stepIndex).reverse()
  }, [events, stepIndex])
  const algoMeta = algoRegistry[storeAlgoId]

  return (
    <div className={s.playgroundPage}>
      <section className={clsx(s.panel, s.playgroundHeader)}>
        <div>
          <p className={s.eyebrow}>Sorting Playground</p>
          <h2>{algoMeta.name}</h2>
          <p>{algoMeta.description}</p>
          <p className={s.muted}>
            n={inputConfig.n}, pattern={inputConfig.pattern}, seed={inputConfig.seed}
          </p>
        </div>
        <div className={s.algoSwitch}>
          {registryList.map((algo) => (
            <Link
              key={algo.id}
              to="/sorting/$algo"
              params={{ algo: algo.id }}
              className={s.pill({ active: algo.id === storeAlgoId })}
            >
              {algo.name}
            </Link>
          ))}
        </div>
      </section>

      <section className={s.playgroundGrid}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
          <CodeView lines={algoMeta.code} activeLine={currentEvent?.line} />
        </motion.div>

        <motion.section
          className={clsx(s.panel, s.canvasPanel)}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
        >
          <h3>Visualizer</h3>
          <CanvasVisualizer array={currentArray} currentEvent={currentEvent} />
        </motion.section>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: 0.1 }}>
          <Inspector
            currentEvent={currentEvent}
            recentEvents={recentEvents}
            stepIndex={stepIndex}
            totalSteps={events.length}
          />
        </motion.div>
      </section>

      <ControlBar
        status={status}
        speed={speed}
        n={inputConfig.n}
        seed={inputConfig.seed}
        pattern={inputConfig.pattern}
        onTogglePlay={togglePlay}
        onStep={stepForward}
        onReset={reset}
        onSpeedChange={setSpeed}
        onNChange={setN}
        onSeedChange={setSeed}
        onPatternChange={setPattern}
        onRegenerate={regenerate}
      />
    </div>
  )
}
