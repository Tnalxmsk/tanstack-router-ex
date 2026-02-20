import { useEffect, useMemo, useRef } from 'react'
import * as s from '../../../app/styles/app.css'
import type { StepEvent } from '../engine/types'

type CanvasVisualizerProps = {
  array: number[]
  currentEvent?: StepEvent
}

function resolveColor(reference: string) {
  if (!reference.startsWith('var(')) return reference
  const variableName = reference.slice(4, -1)
  return getComputedStyle(document.documentElement).getPropertyValue(variableName).trim()
}

const roleColorRef = {
  base: s.vars.role.base,
  compare: s.vars.role.compare,
  swap: s.vars.role.swap,
  pivot: s.vars.role.pivot,
  range: s.vars.role.range,
  done: s.vars.role.done,
} as const

export function CanvasVisualizer({ array, currentEvent }: CanvasVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const styleMap = useMemo(() => {
    const indices = new Set(currentEvent?.indices ?? [])
    const pivotIndex = currentEvent?.meta?.pivot
    const rangeL = currentEvent?.meta?.l
    const rangeR = currentEvent?.meta?.r

    return array.map((_, index) => {
      const inRange = rangeL !== undefined && rangeR !== undefined && rangeL <= index && index <= rangeR
      if (pivotIndex === index) return 'pivot'
      if (indices.has(index)) {
        if (currentEvent?.kind === 'compare') return 'compare'
        if (currentEvent?.kind === 'swap' || currentEvent?.kind === 'set') return 'swap'
        return 'compare'
      }
      if (currentEvent?.kind === 'done') return 'done'
      if (inRange) return 'range'
      return 'base'
    })
  }, [array, currentEvent])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const background = resolveColor(s.vars.color.bgCanvas)
    const roleColor = {
      base: resolveColor(roleColorRef.base),
      compare: resolveColor(roleColorRef.compare),
      swap: resolveColor(roleColorRef.swap),
      pivot: resolveColor(roleColorRef.pivot),
      range: resolveColor(roleColorRef.range),
      done: resolveColor(roleColorRef.done),
    }

    const draw = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      const width = Math.max(320, rect.width)
      const height = Math.max(280, rect.height)

      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)

      context.fillStyle = background
      context.fillRect(0, 0, width, height)

      const gap = 1
      const barWidth = width / Math.max(1, array.length)
      const maxValue = Math.max(...array, 1)

      for (let i = 0; i < array.length; i += 1) {
        const value = array[i]
        const normalized = value / maxValue
        const barHeight = Math.max(2, normalized * (height - 20))
        const x = i * barWidth
        const y = height - barHeight
        context.fillStyle = roleColor[styleMap[i]]
        context.fillRect(x + gap, y, Math.max(1, barWidth - gap * 2), barHeight)
      }
    }

    draw()
  }, [array, styleMap])

  return <canvas ref={canvasRef} className={s.canvasSurface} />
}
