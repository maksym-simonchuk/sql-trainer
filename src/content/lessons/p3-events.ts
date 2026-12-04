import type { Lesson } from '../../model/types'

const module = 'P3 · Практикум: Events'
const fixture = 'events'

export const P3: Lesson[] = [
  {
    id: 'ev-dau',
    module,
    fixture,
    title: 'DAU: активні користувачі за день',
    theory: 'Таблиці: activity.',
    task: 'Для кожного дня виведіть кількість унікальних активних користувачів. Колонки day, users. Сортування за day.',
    starter: `select day, count(*) as users
  from activity
 order by day`,
    solution: `select day, count(distinct user_id) as users from activity group by day order by day`,
    orderSensitive: true,
    hints: ['group by day', 'count(distinct user_id)'],
  },
  {
    id: 'ev-signups-running',
    module,
    fixture,
    title: 'Реєстрації наростаючим підсумком',
    theory: 'Таблиці: users.',
    task: 'Для кожної signup_date виведіть signups — кількість реєстрацій цього дня, і total — наростаючий підсумок реєстрацій. Колонки signup_date, signups, total. Сортування за signup_date.',
    starter: `select signup_date, count(*) as signups
  from users
 group by signup_date
 order by signup_date`,
    solution: `select signup_date, count(*) as signups, sum(count(*)) over (order by signup_date) as total from users group by signup_date order by signup_date`,
    orderSensitive: true,
    hints: ['Спершу group by signup_date, потім віконна функція поверх агрегату', 'sum(count(*)) over (order by signup_date)'],
  },
  {
    id: 'ev-first-last',
    module,
    fixture,
    title: 'Перша й остання сесія',
    theory: 'Таблиці: sessions.',
    task: 'Для кожного користувача виведіть час початку першої та останньої сесії. Колонки user_id, first_start, last_start. Сортування за user_id.',
    starter: `select user_id, started_at
  from sessions
 order by user_id`,
    solution: `select user_id, min(started_at) as first_start, max(started_at) as last_start from sessions group by user_id order by user_id`,
    orderSensitive: true,
    hints: ['min() і max() по started_at з group by user_id'],
  },
  {
    id: 'ev-long-sessions',
    module,
    fixture,
    title: 'Сесії довші за 30 хвилин',
    theory: 'Таблиці: sessions.',
    task: 'Виведіть id сесії та її тривалість minutes (хвилини, ROUND до цілого) для сесій довших за 30 хвилин. Сесії без ended_at пропустіть. Колонки id, minutes. Сортування за id.',
    starter: `select id, ended_at - started_at as minutes
  from sessions
 order by id`,
    solution: `select id, round(extract(epoch from (ended_at - started_at)) / 60, 0) as minutes from sessions where extract(epoch from (ended_at - started_at)) / 60 > 30 order by id`,
    orderSensitive: true,
    hints: ['ended_at - started_at дає інтервал; секунди: extract(epoch from ...)', 'Діліть на 60 і фільтруйте через where; NULL у ended_at відсіється сам'],
    oracleNote: 'В Oracle різниця TIMESTAMP — INTERVAL, а різниця DATE — дні (× 24 × 60 для хвилин).',
  },
  {
    id: 'ev-no-session',
    module,
    fixture,
    title: 'Зареєструвались, але не заходили',
    theory: 'Таблиці: users, sessions.',
    task: 'Виведіть name користувачів, які жодного разу не мали сесії.',
    starter: `select name
  from users`,
    solution: `select name from users u where not exists (select 1 from sessions s where s.user_id = u.id)`,
    hints: ['not exists або left join ... where s.id is null'],
  },
  {
    id: 'ev-mobile-share',
    module,
    fixture,
    title: 'Частка мобільних сесій',
    theory: 'Таблиці: sessions.',
    task: "Виведіть одним числом mobile_pct — відсоток сесій з device = 'mobile' від усіх сесій, ROUND до 1 знака.",
    starter: `select count(*) as mobile_pct
  from sessions
 where device = 'mobile'`,
    solution: `select round(100.0 * count(case when device = 'mobile' then 1 end) / count(*), 1) as mobile_pct from sessions`,
    hints: ["count(case when device = 'mobile' then 1 end) рахує лише мобільні", '100.0 * … / count(*), щоб не було цілочисельного ділення'],
  },
  {
    id: 'ev-active-days',
    module,
    fixture,
    title: 'Активні щонайменше 3 дні',
    theory: 'Таблиці: activity.',
    task: 'Виведіть користувачів, які були активні у 3 і більше різних днів, та кількість таких днів. Колонки user_id, days. Сортування за user_id.',
    starter: `select user_id, count(*) as days
  from activity
 group by user_id
 order by user_id`,
    solution: `select user_id, count(distinct day) as days from activity group by user_id having count(distinct day) >= 3 order by user_id`,
    orderSensitive: true,
    hints: ['Умова на агрегат — у having, не у where'],
  },
  {
    id: 'ev-dup-views',
    module,
    fixture,
    title: 'Дублікати переглядів',
    theory: 'Таблиці: page_views.',
    task: 'Знайдіть повні дублікати переглядів — однакові user_id, ts, page, props, що зустрічаються більше одного разу. Колонки user_id, ts, page, cnt (кількість повторів).',
    starter: `select user_id, ts, page, count(*) as cnt
  from page_views
 group by user_id, ts, page`,
    solution: `select user_id, ts, page, count(*) as cnt from page_views group by user_id, ts, page, props having count(*) > 1`,
    hints: ['group by по всіх полях, що мають збігатися', 'having count(*) > 1'],
  },
  {
    id: 'ev-funnel',
    module,
    fixture,
    title: 'Воронка: унікальні користувачі за кроками',
    theory: 'Таблиці: page_views.',
    task: 'Для кожної сторінки виведіть кількість унікальних користувачів, що її бачили. Колонки page, users. Сортування за users за спаданням.',
    starter: `select page, count(*) as users
  from page_views
 group by page
 order by users desc`,
    solution: `select page, count(distinct user_id) as users from page_views group by page order by users desc`,
    orderSensitive: true,
    hints: ['Один користувач міг відкрити сторінку кілька разів — потрібен distinct'],
  },
  {
    id: 'ev-conversion',
    module,
    fixture,
    title: 'Конверсія в checkout',
    theory: 'Таблиці: page_views.',
    task: "Виведіть одним числом conv_pct — відсоток унікальних користувачів, що мають перегляди, які дійшли до page = 'checkout'. ROUND до 1 знака.",
    starter: `select count(distinct user_id) as conv_pct
  from page_views
 where page = 'checkout'`,
    solution: `select round(100.0 * count(distinct case when page = 'checkout' then user_id end) / count(distinct user_id), 1) as conv_pct from page_views`,
    hints: ['Чисельник і знаменник — з одного запиту, без where', "count(distinct case when page = 'checkout' then user_id end)"],
  },
  {
    id: 'ev-max-gap',
    module,
    fixture,
    title: 'Найбільша пауза між переглядами',
    theory: 'Таблиці: page_views.',
    task: 'Для кожного користувача знайдіть найбільшу паузу в хвилинах (ROUND до цілого) між двома послідовними переглядами (порядок за ts, потім id). Користувачів з одним переглядом пропустіть. Колонки user_id, max_gap_min. Сортування за user_id.',
    starter: `select user_id, max(ts) as max_gap_min
  from page_views
 group by user_id
 order by user_id`,
    solution: `select user_id, max(gap) as max_gap_min from (select user_id, round(extract(epoch from (ts - lag(ts) over (partition by user_id order by ts, id))) / 60, 0) as gap from page_views) t where gap is not null group by user_id order by user_id`,
    orderSensitive: true,
    hints: ['lag(ts) over (partition by user_id order by ts, id) — попередній перегляд', 'Різницю обчисліть у підзапиті, а max — зовні'],
  },
  {
    id: 'ev-streak',
    module,
    fixture,
    title: 'Найдовша серія днів поспіль',
    theory: 'Таблиці: activity.',
    task: 'Для кожного користувача знайдіть найдовшу серію послідовних днів активності. Колонки user_id, best_streak. Сортування за user_id.',
    starter: `select user_id, count(*) as best_streak
  from activity
 group by user_id
 order by user_id`,
    solution: `select user_id, max(len) as best_streak from (select user_id, count(*) as len from (select user_id, day - cast(row_number() over (partition by user_id order by day) as int) as grp from activity) a group by user_id, grp) s group by user_id order by user_id`,
    orderSensitive: true,
    hints: ['Gaps & islands: day − cast(row_number() as int) однакове в межах серії', 'Згрупуйте за (user_id, grp), порахуйте дні, потім max по користувачу'],
  },
  {
    id: 'ev-revenue',
    module,
    fixture,
    title: 'Виручка з checkout за валютами',
    theory: 'Таблиці: page_views (props — JSON-текст).',
    task: "Для переглядів page = 'checkout' підсумуйте amount із props за кожною currency. Колонки currency, total. Сортування за currency.",
    starter: `select props
  from page_views
 where page = 'checkout'`,
    solution: `select json_value(props, '$.currency') as currency, sum(cast(json_value(props, '$.amount') as number)) as total from page_views where page = 'checkout' group by json_value(props, '$.currency') order by currency`,
    orderSensitive: true,
    hints: ["json_value(props, '$.currency') і json_value(props, '$.amount')", 'json_value повертає текст — перед sum приведіть до числа: cast(... as number)'],
  },
]
