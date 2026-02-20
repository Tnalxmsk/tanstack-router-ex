import clsx from 'clsx'
import * as s from '../../../app/styles/app.css'

type CodeViewProps = {
  lines: string[]
  activeLine?: number
}

export function CodeView({ lines, activeLine }: CodeViewProps) {
  return (
    <section className={clsx(s.panel, s.codePanel)}>
      <h3>Code</h3>
      <pre className={s.codeBlock}>
        {lines.map((line, index) => {
          const lineNo = index + 1
          return (
            <div key={lineNo} className={clsx(s.codeLine({ active: lineNo === activeLine }))}>
              <span className={s.lineNo}>{lineNo.toString().padStart(2, '0')}</span>
              <code>{line}</code>
            </div>
          )
        })}
      </pre>
    </section>
  )
}
