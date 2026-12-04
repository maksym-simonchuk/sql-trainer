import { useEffect, useRef, useState } from 'react'
import type { PGlite } from '@electric-sql/pglite'
import { FIXTURES } from '../content/fixtures'
import type { Lesson, Outcome, TableSchema, Verdict } from '../model/types'
import { execOracle, grade, openDb, readSchema } from './engine'

export function useLesson(lesson: Lesson, onResult: (id: string, ok: boolean) => void) {
  const db = useRef<Promise<PGlite>>(null)
  const sql = useRef(lesson.starter)
  const [outcome, setOutcome] = useState<Outcome | null>(null)
  const [verdict, setVerdict] = useState<Verdict>(null)
  const [hintsShown, setHints] = useState(0)
  const [busy, setBusy] = useState(true)
  const [schema, setSchema] = useState<TableSchema[]>([])

  useEffect(() => {
    sql.current = lesson.starter
    setOutcome(null)
    setVerdict(null)
    setHints(0)
    setBusy(true)
    const p = openDb(FIXTURES[lesson.fixture])
    db.current = p
    p.then(async (d) => {
      const s = await readSchema(d)
      if (db.current !== p) return
      setSchema(s)
      setBusy(false)
    })
  }, [lesson])

  const withDb = async (fn: (d: PGlite) => Promise<void>) => {
    setBusy(true)
    await fn(await db.current!)
    setBusy(false)
  }

  return {
    outcome,
    verdict,
    hintsShown,
    busy,
    schema,
    onChange: (v: string) => (sql.current = v),
    onHint: () => setHints((n) => n + 1),
    onRun: () => withDb(async (d) => setOutcome(await execOracle(d, sql.current))),
    onCheck: () =>
      withDb(async (d) => {
        setOutcome(await execOracle(d, sql.current))
        const ok = await grade(d, lesson, sql.current)
        setVerdict(ok ? 'pass' : 'fail')
        onResult(lesson.id, ok)
      }),
  }
}
