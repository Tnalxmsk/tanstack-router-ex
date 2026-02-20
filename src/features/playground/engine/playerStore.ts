import { create } from 'zustand'
import { algoRegistry, type AlgoId } from '../algorithms/registry'
import { generateArray, normalizeInputConfig } from '../input/generateArray'
import { applyEvent } from './applyEvent'
import type { InputConfig, InputPattern, PlayerStatus, StepEvent } from './types'

const DEFAULT_ALGO: AlgoId = 'insertion'

const DEFAULT_INPUT: InputConfig = {
  n: 40,
  pattern: 'random',
  seed: 42,
}

const DEFAULT_SPEED = 1

type PlayerState = {
  algoId: AlgoId
  inputConfig: InputConfig
  events: StepEvent[]
  baseArray: number[]
  currentArray: number[]
  stepIndex: number
  status: PlayerStatus
  speed: number
  setAlgoId: (algoId: AlgoId) => void
  setInputConfig: (partial: Partial<InputConfig>) => void
  setPattern: (pattern: InputPattern) => void
  setSpeed: (speed: number) => void
  setSeed: (seed: number) => void
  setN: (n: number) => void
  play: () => void
  pause: () => void
  togglePlay: () => void
  stepForward: () => void
  reset: () => void
  regenerate: () => void
}

function createScenario(algoId: AlgoId, inputConfig: InputConfig) {
  const normalized = normalizeInputConfig(inputConfig)
  const baseArray = generateArray(normalized)
  const events = algoRegistry[algoId].createEvents(baseArray)
  return { inputConfig: normalized, baseArray, events, currentArray: baseArray.slice() }
}

export const usePlayerStore = create<PlayerState>((set, get) => {
  const initial = createScenario(DEFAULT_ALGO, DEFAULT_INPUT)

  return {
    algoId: DEFAULT_ALGO,
    inputConfig: initial.inputConfig,
    events: initial.events,
    baseArray: initial.baseArray,
    currentArray: initial.currentArray,
    stepIndex: 0,
    status: 'idle',
    speed: DEFAULT_SPEED,

    setAlgoId: (algoId) => {
      const next = createScenario(algoId, get().inputConfig)
      set({
        algoId,
        ...next,
        stepIndex: 0,
        status: 'idle',
      })
    },

    setInputConfig: (partial) => {
      const nextInput = normalizeInputConfig({ ...get().inputConfig, ...partial })
      const next = createScenario(get().algoId, nextInput)
      set({
        ...next,
        inputConfig: nextInput,
        stepIndex: 0,
        status: 'idle',
      })
    },

    setPattern: (pattern) => get().setInputConfig({ pattern }),

    setSpeed: (speed) => {
      const safeSpeed = Math.max(0.25, Math.min(4, speed))
      set({ speed: safeSpeed })
    },

    setSeed: (seed) => get().setInputConfig({ seed }),

    setN: (n) => get().setInputConfig({ n }),

    play: () => {
      const state = get()
      if (state.status === 'done') {
        set({
          stepIndex: 0,
          currentArray: state.baseArray.slice(),
          status: 'playing',
        })
        return
      }
      set({ status: 'playing' })
    },

    pause: () => set({ status: 'paused' }),

    togglePlay: () => {
      const { status, play, pause } = get()
      if (status === 'playing') {
        pause()
      } else {
        play()
      }
    },

    stepForward: () => {
      const state = get()
      if (state.stepIndex >= state.events.length) {
        set({ status: 'done' })
        return
      }

      const event = state.events[state.stepIndex]
      const nextArray = applyEvent(state.currentArray, event)
      const nextStepIndex = state.stepIndex + 1
      const isDone = event.kind === 'done' || nextStepIndex >= state.events.length

      set({
        currentArray: nextArray,
        stepIndex: nextStepIndex,
        status: isDone ? 'done' : state.status,
      })
    },

    reset: () => {
      set((state) => ({
        stepIndex: 0,
        currentArray: state.baseArray.slice(),
        status: 'idle',
      }))
    },

    regenerate: () => {
      const state = get()
      const next = createScenario(state.algoId, state.inputConfig)
      set({
        ...next,
        stepIndex: 0,
        status: 'idle',
      })
    },
  }
})
