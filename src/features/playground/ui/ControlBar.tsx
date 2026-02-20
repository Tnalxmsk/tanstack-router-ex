import clsx from 'clsx'
import * as s from '../../../app/styles/app.css'
import type { InputPattern, PlayerStatus } from '../engine/types'

type ControlBarProps = {
  status: PlayerStatus
  speed: number
  n: number
  seed: number
  pattern: InputPattern
  onTogglePlay: () => void
  onStep: () => void
  onReset: () => void
  onSpeedChange: (speed: number) => void
  onNChange: (n: number) => void
  onSeedChange: (seed: number) => void
  onPatternChange: (pattern: InputPattern) => void
  onRegenerate: () => void
}

export function ControlBar(props: ControlBarProps) {
  const {
    status,
    speed,
    n,
    seed,
    pattern,
    onTogglePlay,
    onStep,
    onReset,
    onSpeedChange,
    onNChange,
    onSeedChange,
    onPatternChange,
    onRegenerate,
  } = props

  return (
    <section className={clsx(s.panel, s.controlBar)}>
      <div className={s.controlRow}>
        <button onClick={onTogglePlay} className={s.button({ tone: 'primary' })}>
          {status === 'playing' ? 'Pause' : 'Play'}
        </button>
        <button onClick={onStep} className={s.button()}>
          Step
        </button>
        <button onClick={onReset} className={s.button()}>
          Reset
        </button>
      </div>

      <div className={s.controlRow}>
        <label className={s.inlineLabel}>
          Speed
          <input
            type="range"
            min={0.25}
            max={4}
            step={0.25}
            value={speed}
            onChange={(event) => onSpeedChange(Number(event.target.value))}
          />
          <span>{speed.toFixed(2)}x</span>
        </label>
      </div>

      <div className={s.controlRow}>
        <label className={s.inlineLabel}>
          N ({n})
          <input
            type="range"
            min={10}
            max={200}
            step={1}
            value={n}
            onChange={(event) => onNChange(Number(event.target.value))}
          />
        </label>
      </div>

      <div className={clsx(s.controlRow, s.controlRowMulti)}>
        <label className={s.inlineLabel}>
          Pattern
          <select value={pattern} onChange={(event) => onPatternChange(event.target.value as InputPattern)}>
            <option value="random">Random</option>
            <option value="sorted">Sorted</option>
            <option value="reversed">Reversed</option>
            <option value="nearlySorted">Nearly Sorted</option>
          </select>
        </label>
        <label className={s.inlineLabel}>
          Seed
          <input
            type="number"
            value={seed}
            onChange={(event) => onSeedChange(Number(event.target.value))}
          />
        </label>
        <button onClick={onRegenerate} className={s.button()}>
          Regenerate
        </button>
      </div>
    </section>
  )
}
