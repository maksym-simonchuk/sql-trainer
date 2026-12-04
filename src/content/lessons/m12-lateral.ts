import type { Lesson } from '../../model/types'

const module = 'M12 · OUTER APPLY, пагінація'

export const M12: Lesson[] = [
  {
    id: 'outer-apply',
    module,
    title: 'OUTER APPLY: підзапит на кожен рядок',
    fixture: 'sodu',
    theory: 'OUTER APPLY (підзапит) виконує підзапит для кожного рядка зовнішньої таблиці й бачить її колонки. Як LEFT JOIN, але з корельованим підзапитом. У проєкті — 234 рази.',
    example: `select c.name, v.cnt
  from crews c
  outer apply (select count(*) as cnt
                 from vehicles v where v.crew_id = c.id) v;`,
    task: 'Для кожного караулу виведіть name і last_order — максимальну order_date нарядів його підрозділу (crews.org_id = guard_orders.org_id). Колонки name, last_order. Сортування за name.',
    starter: `select c.name
  from crews c
 order by c.name`,
    solution: `select c.name, g.last_order from crews c outer apply (select max(order_date) as last_order from guard_orders go where go.org_id = c.org_id) g order by c.name`,
    orderSensitive: true,
    hints: ['outer apply (select max(order_date) as last_order from guard_orders go where go.org_id = c.org_id) g'],
  },
  {
    id: 'top-n',
    module,
    title: 'FETCH FIRST n ROWS ONLY',
    fixture: 'sodu',
    theory: 'Oracle 12c+: ORDER BY … FETCH FIRST n ROWS ONLY — топ-N після сортування (безпечніше за ROWNUM).',
    example: `select plate from vehicles
 order by plate
 fetch first 2 rows only;`,
    task: 'Виведіть id і persons_number трьох нарядів з найбільшим persons_number (NULL не враховувати). Сортування за persons_number desc.',
    starter: `select id, persons_number
  from guard_orders
 where persons_number is not null
 order by persons_number desc`,
    solution: `select id, persons_number from guard_orders where persons_number is not null order by persons_number desc fetch first 3 rows only`,
    orderSensitive: true,
    hints: ['fetch first 3 rows only — після order by'],
    oracleNote: 'Класичний ROWNUM <= 3 спрацьовує ДО ORDER BY: потрібно обгортати відсортований запит підзапитом.',
  },
  {
    id: 'offset-page',
    module,
    title: 'OFFSET … FETCH: сторінки',
    fixture: 'sodu',
    theory: 'OFFSET n ROWS FETCH NEXT m ROWS ONLY — пропустити n рядків і взяти m. Це пагінація.',
    example: `select plate from vehicles
 order by plate
 offset 2 rows fetch next 2 rows only;
-- сторінка 2 по 2`,
    task: 'Виведіть id нарядів, відсортованих за id, сторінка 2 по 3 рядки (пропустити 3, взяти 3).',
    starter: `select id
  from guard_orders
 order by id`,
    solution: `select id from guard_orders order by id offset 3 rows fetch next 3 rows only`,
    orderSensitive: true,
    hints: ['offset 3 rows fetch next 3 rows only'],
  },
  {
    id: 'apply-top1',
    module,
    title: 'Топ-1 на групу через CROSS APPLY',
    fixture: 'sodu',
    theory: 'Підзапит в APPLY може мати ORDER BY … FETCH FIRST 1 ROWS ONLY — отримаємо «найкращий рядок» для кожного зовнішнього. CROSS APPLY відкидає групи без рядків, OUTER APPLY залишає їх.',
    example: `select o.id, g.id as last_id
  from org_struct o
  cross apply (select id from guard_orders go
                where go.org_id = o.id
                order by order_date desc fetch first 1 rows only) g;`,
    task: 'Для кожного підрозділу, що має наряди, виведіть org_id і order_id — id наряду з найбільшим persons_number (NULL не враховувати). Сортування за org_id.',
    starter: `select o.id as org_id
  from org_struct o
 order by o.id`,
    solution: `select o.id as org_id, g.id as order_id from org_struct o cross apply (select go.id from guard_orders go where go.org_id = o.id and go.persons_number is not null order by go.persons_number desc fetch first 1 rows only) g order by o.id`,
    orderSensitive: true,
    hints: ['всередині cross apply: order by go.persons_number desc fetch first 1 rows only', 'не забудьте go.persons_number is not null'],
  },
  {
    id: 'keyset-page',
    module,
    title: 'Keyset-пагінація',
    fixture: 'sodu',
    theory: 'OFFSET на великих сторінках повільний: БД рахує й відкидає пропущені рядки. Keyset: запам’ятати ключ останнього рядка й питати «що після нього» — WHERE key > :last ORDER BY key FETCH FIRST n. Для складного ключа умова розписується вручну.',
    example: `select id from guard_orders
 where id > 3
 order by id
 fetch first 2 rows only;
-- наступна сторінка після id = 3`,
    task: 'Остання побачена пара — (order_date = 2026-03-02, id = 2). Виведіть id і order_date наступних 3 нарядів. Сортування за order_date, id.',
    starter: `select id, order_date
  from guard_orders
 order by order_date, id
 fetch first 3 rows only`,
    solution: `select id, order_date from guard_orders where order_date > date '2026-03-02' or (order_date = date '2026-03-02' and id > 2) order by order_date, id fetch first 3 rows only`,
    orderSensitive: true,
    hints: ["where order_date > date '2026-03-02' or (order_date = date '2026-03-02' and id > 2)"],
    oracleNote: 'Oracle не підтримує порівняння рядкових кортежів (a, b) > (x, y) — умову розписують через OR.',
  },
]
