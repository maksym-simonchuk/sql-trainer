import type { Lesson } from '../../model/types'

export const M8: Lesson[] = [
  {
    id: 'connect-by',
    module: 'M8 · Ієрархії',
    title: 'CONNECT BY: обхід дерева',
    fixture: 'sodu',
    theory:
      'Дерево підрозділів зберігається як parent_id. Oracle обходить його так:\nSTART WITH <корінь> CONNECT BY PRIOR id = parent_id\nLEVEL — глибина (1 = корінь). Саме так у проєкті шукають «гарнізон» підрозділу.',
    example: `select name, level
  from org_struct
 start with parent_id is null
 connect by prior id = parent_id;
-- обхід дерева згори вниз`,
    task: 'Виведіть name і LEVEL (колонка lvl) для всього дерева від кореня (parent_id IS NULL), сортування за id.',
    starter: `select name, level as lvl
  from org_struct
 order by id`,
    solution: `select name, level as lvl from org_struct start with parent_id is null connect by prior id = parent_id order by id`,
    orderSensitive: true,
    hints: ['START WITH parent_id IS NULL', 'CONNECT BY PRIOR id = parent_id'],
    oracleNote: 'PRIOR стоїть з боку «батька». PRIOR parent_id = id йде вгору по дереву.',
  },
  {
    id: 'connect-by-level',
    module: 'M8 · Ієрархії',
    title: 'LEVEL у WHERE: вибір рівня',
    fixture: 'sodu',
    theory: 'LEVEL можна фільтрувати: WHERE level = 3 залишає лише вузли третього рівня (корінь = 1).',
    example: `select name from org_struct
 where level = 2
 start with parent_id is null
 connect by prior id = parent_id;`,
    task: 'Виведіть name підрозділів на третьому рівні дерева (корінь — рівень 1). Сортування за name.',
    starter: `select name
  from org_struct
 order by name`,
    solution: `select name from org_struct where level = 3 start with parent_id is null connect by prior id = parent_id order by name`,
    orderSensitive: true,
    hints: ['where level = 3 стоїть перед start with'],
  },
  {
    id: 'connect-by-descendants',
    module: 'M8 · Ієрархії',
    title: 'Усі нащадки вузла',
    fixture: 'sodu',
    theory: 'START WITH id = N починає обхід не з кореня, а з вузла N: у результаті сам вузол і всі його нащадки на будь-якій глибині. Вузол N виключають умовою id <> N.',
    example: `select id, name from org_struct
 start with id = 3
 connect by prior id = parent_id;`,
    task: 'Виведіть id і name усіх нащадків підрозділу з id = 1 (сам підрозділ 1 не потрібен). Сортування за id.',
    starter: `select id, name
  from org_struct
 where parent_id = 1
 order by id`,
    solution: `select id, name from org_struct where id <> 1 start with id = 1 connect by prior id = parent_id order by id`,
    orderSensitive: true,
    hints: ['start with id = 1 connect by prior id = parent_id', 'where id <> 1 — прибрати сам вузол'],
  },
  {
    id: 'connect-by-up',
    module: 'M8 · Ієрархії',
    title: 'Вгору до кореня',
    fixture: 'sodu',
    theory: 'Якщо PRIOR стоїть біля parent_id, обхід іде вгору: CONNECT BY PRIOR parent_id = id. З цього вузла — до батька, діда й кореня.',
    example: `select id, name from org_struct
 start with id = 6
 connect by prior parent_id = id;`,
    task: 'Виведіть id і name ланцюжка від підрозділу з id = 4 до кореня (включно з обома). Сортування за id.',
    starter: `select id, name
  from org_struct
 where id = 4`,
    solution: `select id, name from org_struct start with id = 4 connect by prior parent_id = id order by id`,
    orderSensitive: true,
    hints: ['connect by prior parent_id = id'],
    oracleNote: 'PRIOR parent_id = id — «батько поточного рядка = id наступного», тому рух іде вгору.',
  },
  {
    id: 'recursive-path',
    module: 'M8 · Ієрархії',
    title: 'Шлях вузла через рекурсивний WITH',
    fixture: 'sodu',
    theory: 'SYS_CONNECT_BY_PATH тут недоступний, але шлях будують рекурсивним WITH: якір — корінь, крок — приєднати дітей і дописати їхнє ім’я: t.path || \' > \' || o.name.',
    example: `with recursive t(id, lvl) as (
  select id, 1 from org_struct where parent_id is null
  union all
  select o.id, t.lvl + 1 from org_struct o join t on o.parent_id = t.id
)
select id, lvl from t;`,
    task: 'Для кожного підрозділу виведіть id і path — імена від кореня через " > " (наприклад «Головне управління > Центр А»). Сортування за id.',
    starter: `select id, name as path
  from org_struct
 order by id`,
    solution: `with recursive t(id, path) as (select id, name from org_struct where parent_id is null union all select o.id, t.path || ' > ' || o.name from org_struct o join t on o.parent_id = t.id) select id, path from t order by id`,
    orderSensitive: true,
    hints: ['якір: select id, name from org_struct where parent_id is null', "крок: t.path || ' > ' || o.name"],
    oracleNote: 'В Oracle: with t(id, path) as (…) без слова RECURSIVE; або SYS_CONNECT_BY_PATH(name, \' > \') у CONNECT BY.',
  },
]
