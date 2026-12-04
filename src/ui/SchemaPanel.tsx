import type { TableSchema } from '../model/types'

type Props = { schema: TableSchema[] }

export function SchemaPanel({ schema }: Props) {
  return (
    <aside className="schema" aria-label="Таблиці бази">
      <h2>Таблиці</h2>
      {schema.map((t) => (
        <details key={t.table} open>
          <summary>{t.table}</summary>
          <ul>
            {t.cols.map((c) => (
              <li key={c.name}>
                <span>{c.name}</span>
                <small>{c.type}</small>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </aside>
  )
}
