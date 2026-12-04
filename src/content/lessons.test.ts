import { describe, expect, it } from 'vitest'
import { FIXTURES } from './fixtures'
import { LESSONS } from './lessons'
import { execOracle, grade, openDb, readSchema } from '../lib/engine'

describe.each(LESSONS)('lesson $id', (lesson) => {
  it('solution passes its own check and starter does not', async () => {
    const db = await openDb(FIXTURES[lesson.fixture])
    expect((await execOracle(db, lesson.solution)).ok).toBe(true)
    expect(await grade(db, lesson, lesson.solution)).toBe(true)
    expect(await grade(db, lesson, lesson.starter)).toBe(false)
  })
})

describe.each(LESSONS.filter((l) => l.example))('example $id', (lesson) => {
  it('runs without error', async () => {
    const db = await openDb(FIXTURES[lesson.fixture])
    const r = await execOracle(db, lesson.example!.split(';')[0])
    expect(r).toMatchObject({ ok: true })
  })
})

describe('lessons registry', () => {
  it('ids are unique', () => {
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length)
  })
})

describe('readSchema', () => {
  it('lists fixture tables with their columns', async () => {
    const schema = await readSchema(await openDb(FIXTURES.sodu))
    expect(schema.map((t) => t.table)).toContain('crew_staff')
    expect(schema.find((t) => t.table === 'crew_staff')!.cols.map((c) => c.name)).toContain('crew_id')
  })
})
