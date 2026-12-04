import type { Lesson } from '../../model/types'

const module = 'M7 · WITH (CTE)'

export const M7: Lesson[] = [
  {
    id: 'cte-basic',
    module,
    title: 'WITH: іменований підзапит',
    fixture: 'sodu',
    theory: 'WITH x AS (select …) дає підзапиту ім’я, яке можна використати нижче як таблицю. Читабельніше за вкладені підзапити. У проєкті — 26 разів.',
    example: `with low as (
  select * from vehicles where fuel_pct < 40
)
select plate from low;`,
    task: 'Через WITH пораховайте людей у кожному караулі (cnt), потім виведіть crew_id і cnt лише для караулів, де cnt > 2.',
    starter: `with c as (
  select crew_id, count(*) as cnt
    from crew_staff
   group by crew_id
)
select * from c`,
    solution: `with c as (select crew_id, count(*) as cnt from crew_staff group by crew_id) select crew_id, cnt from c where cnt > 2`,
    hints: ['where cnt > 2 у фінальному select'],
  },
  {
    id: 'cte-two',
    module,
    title: 'Два CTE поспіль',
    fixture: 'sodu',
    theory: 'Кілька CTE перелічуються через кому, наступний бачить попередні.',
    example: `with a as (select id from crews where status = 'ON_DUTY'),
     b as (select crew_id from vehicles)
select a.id from a join b on b.crew_id = a.id;`,
    task: 'Побудуйте CTE staff_cnt (crew_id, cnt людей) і veh_cnt (crew_id, cnt машин). Виведіть crews.name, staff_cnt.cnt як staff, veh_cnt.cnt як veh для караулів, що є в обох CTE.',
    starter: `with staff_cnt as (
  select crew_id, count(*) as cnt from crew_staff group by crew_id
)
select * from staff_cnt`,
    solution: `with staff_cnt as (select crew_id, count(*) as cnt from crew_staff group by crew_id), veh_cnt as (select crew_id, count(*) as cnt from vehicles group by crew_id) select c.name, s.cnt as staff, v.cnt as veh from crews c join staff_cnt s on s.crew_id = c.id join veh_cnt v on v.crew_id = c.id`,
    hints: ['with a as (…), b as (…) select … from crews c join a … join b …'],
  },
  {
    id: 'cte-chain',
    module,
    title: 'Ланцюжок CTE: другий читає перший',
    fixture: 'sodu',
    theory: 'Наступний CTE може звертатися до попереднього: with a as (…), b as (select … from a) …. Так розбивають складний розрахунок на прості кроки.',
    example: `with a as (select crew_id, count(*) as cnt from crew_staff group by crew_id),
     b as (select max(cnt) as mx from a)
select mx from b;`,
    task: 'Побудуйте CTE a (crew_id, cnt людей у караулі) і b (av — середнє cnt з a). Виведіть crew_id і cnt караулів, де cnt більше за середнє.',
    starter: `with a as (
  select crew_id, count(*) as cnt from crew_staff group by crew_id
)
select crew_id, cnt from a`,
    solution: `with a as (select crew_id, count(*) as cnt from crew_staff group by crew_id), b as (select avg(cnt) as av from a) select a.crew_id, a.cnt from a, b where a.cnt > b.av`,
    hints: ['b as (select avg(cnt) as av from a)', 'у фінальному select: from a, b where a.cnt > b.av'],
  },
  {
    id: 'cte-reuse',
    module,
    title: 'Один CTE двічі замість повтору підзапиту',
    fixture: 'sodu',
    theory: 'Ім’я CTE можна використати кілька разів в одному запиті — наприклад, у FROM і в підзапиті WHERE. Не треба копіювати один і той самий підзапит.',
    example: `with c as (select crew_id, count(*) as cnt from vehicles group by crew_id)
select crew_id from c where cnt = (select max(cnt) from c);`,
    task: 'Побудуйте CTE c (crew_id, cnt людей у crew_staff). Виведіть crew_id і cnt караулів із найбільшим cnt (їх може бути кілька).',
    starter: `with c as (
  select crew_id, count(*) as cnt from crew_staff group by crew_id
)
select crew_id, cnt from c`,
    solution: `with c as (select crew_id, count(*) as cnt from crew_staff group by crew_id) select crew_id, cnt from c where cnt = (select max(cnt) from c)`,
    hints: ['where cnt = (select max(cnt) from c)'],
  },
  {
    id: 'cte-recursive-dates',
    module,
    title: 'Рекурсивний WITH: ряд дат',
    fixture: 'sodu',
    theory: 'Рекурсивний CTE: якірний select UNION ALL крок, що читає сам CTE, поки не спрацює умова зупинки. Так генерують послідовності чисел і дат, а LEFT JOIN додає «порожні» дні.',
    example: `with recursive n(x) as (
  select 1 from dual
  union all
  select x + 1 from n where x < 5
)
select x from n;`,
    task: 'Згенеруйте дні з 2026-03-01 по 2026-03-05 (CTE d, колонка dt) і виведіть dt та cnt — кількість нарядів з цією order_date (0, якщо нарядів немає). Сортування за dt.',
    starter: `select order_date as dt, count(*) as cnt
  from guard_orders
 group by order_date
 order by dt`,
    solution: `with recursive d(dt) as (select date '2026-03-01' from dual union all select dt + 1 from d where dt < date '2026-03-05') select d.dt, count(g.id) as cnt from d left join guard_orders g on g.order_date = d.dt group by d.dt order by d.dt`,
    orderSensitive: true,
    hints: ['крок рекурсії: select dt + 1 from d where dt < date \'2026-03-05\'', 'left join guard_orders і count(g.id), а не count(*)'],
    oracleNote: 'В Oracle слово RECURSIVE не пишуть: with d(dt) as (…). Список колонок після імені CTE обов’язковий.',
  },
]
