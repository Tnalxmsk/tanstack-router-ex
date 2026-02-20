import clsx from 'clsx'
import * as s from '../../../app/styles/app.css'
import type { StepEvent } from '../engine/types'

type InspectorProps = {
  currentEvent?: StepEvent
  recentEvents: StepEvent[]
  stepIndex: number
  totalSteps: number
}

function pointerValue(value: number | undefined) {
  if (value === undefined) return '-'
  return String(value)
}

export function Inspector({ currentEvent, recentEvents, stepIndex, totalSteps }: InspectorProps) {
  const meta = currentEvent?.meta
  return (
    <section className={clsx(s.panel, s.inspectorPanel)}>
      <h3>Inspector</h3>
      <div className={s.inspectorGrid}>
        <div>i: {pointerValue(meta?.i)}</div>
        <div>j: {pointerValue(meta?.j)}</div>
        <div>k: {pointerValue(meta?.k)}</div>
        <div>pivot: {pointerValue(meta?.pivot)}</div>
        <div>l: {pointerValue(meta?.l)}</div>
        <div>r: {pointerValue(meta?.r)}</div>
      </div>

      <div className={s.messageCard}>
        <p className={s.messageLabel}>Current Message</p>
        <p>{currentEvent?.message ?? '아직 실행 전입니다.'}</p>
      </div>

      <div className={s.messageCard}>
        <p className={s.messageLabel}>Progress</p>
        <p>
          {stepIndex} / {totalSteps}
        </p>
      </div>

      <div className={s.logs}>
        <p className={s.messageLabel}>Recent Events</p>
        {recentEvents.length === 0 ? (
          <p className={s.muted}>이벤트 로그가 없습니다.</p>
        ) : (
          <ul>
            {recentEvents.map((event, idx) => (
              <li key={`${event.kind}-${event.line}-${idx}`}>
                [{event.kind}] {event.message}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
