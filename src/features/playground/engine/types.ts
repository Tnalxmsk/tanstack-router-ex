export type StepEventKind = 'compare' | 'swap' | 'set' | 'mark' | 'range' | 'done'

export type StepEvent = {
  kind: StepEventKind
  indices: number[]
  meta?: {
    i?: number
    j?: number
    k?: number
    pivot?: number
    l?: number
    r?: number
    m?: number
    value?: number
  }
  message: string
  line: number
}

export type InputPattern = 'random' | 'sorted' | 'reversed' | 'nearlySorted'

export type InputConfig = {
  n: number
  pattern: InputPattern
  seed: number
}

export type PlayerStatus = 'idle' | 'playing' | 'paused' | 'done'
