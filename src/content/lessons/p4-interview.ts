import type { Lesson } from '../../model/types'

const module = 'P4 · Практикум: співбесіда'

export const P4: Lesson[] = [
  {
    id: 'int-dup-emails',
    module,
    title: 'Дублі без урахування регістру',
    fixture: 'shop',
    theory: 'Таблиці: customers.',
    task: 'Email-и збігаються без урахування регістру. Залиште в кожній групі найраннішого клієнта (created_at, потім id), а решту виведіть як «на видалення»: колонка id. Клієнтів без email ігноруйте.',
    starter: `select id
  from customers
 where email is not null`,
    solution: `select id from (select id, row_number() over (partition by lower(email) order by created_at, id) as rn from customers where email is not null) t where rn > 1`,
    hints: ['row_number() over (partition by lower(email) order by created_at, id)', 'Обгорніть у підзапит і відфільтруйте rn > 1.'],
  },
  {
    id: 'int-median',
    module,
    title: 'Медіана зарплати по відділах',
    fixture: 'hr',
    theory: 'Таблиці: employees.',
    task: 'Медіанна зарплата в кожному відділі (співробітників без відділу ігноруйте): колонки dept_id, med.',
    starter: `select dept_id, avg(salary) as med
  from employees
 where dept_id is not null
 group by dept_id`,
    solution: `select dept_id, percentile_cont(0.5) within group (order by salary) as med from employees where dept_id is not null group by dept_id`,
    hints: ['percentile_cont(0.5) within group (order by salary)', 'Для парної кількості береться середнє двох центральних.'],
    oracleNote: 'В Oracle є коротша MEDIAN(salary).',
  },
  {
    id: 'int-pivot-case',
    module,
    title: 'Pivot через CASE',
    fixture: 'shop',
    theory: 'Таблиці: orders.',
    task: 'Кількість замовлень за статусами по місяцях: колонки month (YYYY-MM), paid, shipped, cancelled, new_cnt (статуси PAID, SHIPPED, CANCELLED, NEW). Сортування за month.',
    starter: `select to_char(order_date, 'YYYY-MM') as month, status, count(*) as cnt
  from orders
 group by to_char(order_date, 'YYYY-MM'), status
 order by month`,
    solution: `select to_char(order_date, 'YYYY-MM') as month, sum(case when status = 'PAID' then 1 else 0 end) as paid, sum(case when status = 'SHIPPED' then 1 else 0 end) as shipped, sum(case when status = 'CANCELLED' then 1 else 0 end) as cancelled, sum(case when status = 'NEW' then 1 else 0 end) as new_cnt from orders group by to_char(order_date, 'YYYY-MM') order by month`,
    orderSensitive: true,
    hints: ['Одна колонка на статус: sum(case when status = … then 1 else 0 end).', 'Групуйте лише за місяцем.'],
    oracleNote: 'В Oracle для цього є PIVOT; тут він не емулюється — CASE працює всюди.',
  },
  {
    id: 'int-nth-salary',
    module,
    title: 'N-на зарплата без вікон і LIMIT',
    fixture: 'hr',
    theory: 'Таблиці: employees.',
    task: 'Знайдіть третю за величиною унікальну зарплату, не користуючись віконними функціями та LIMIT/FETCH: колонка salary.',
    starter: `select max(salary) as salary
  from employees`,
    solution: `select distinct salary from employees e where 2 = (select count(distinct x.salary) from employees x where x.salary > e.salary)`,
    hints: ['Для шуканої зарплати рівно 2 унікальні зарплати більші за неї.', 'Корельований підзапит: count(distinct x.salary) … where x.salary > e.salary.'],
  },
  {
    id: 'int-gaps',
    module,
    title: 'Пропуски в послідовності дат',
    fixture: 'events',
    theory: 'Таблиці: activity.',
    task: 'Знайдіть діапазони днів без активності між двома сусідніми активними днями користувача: колонки user_id, gap_from, gap_to (перший і останній пропущений день).',
    starter: `select user_id, day as gap_from, day as gap_to
  from activity`,
    solution: `select user_id, day + 1 as gap_from, nd - 1 as gap_to from (select user_id, day, lead(day) over (partition by user_id order by day) as nd from activity) t where nd - day > 1`,
    hints: ['lead(day) over (partition by user_id order by day) — наступний активний день.', 'Пропуск є, якщо наступний день − поточний > 1.'],
  },
  {
    id: 'int-overlap',
    module,
    title: 'Перетин періодів',
    fixture: 'hr',
    theory: 'Таблиці: projects.',
    task: 'Знайдіть пари проєктів, чиї періоди перетинаються (порожній end_date — триває досі): колонки a_id, b_id, де a_id < b_id.',
    starter: `select a.id as a_id, b.id as b_id
  from projects a
  join projects b on a.id < b.id`,
    solution: `select a.id as a_id, b.id as b_id from projects a join projects b on a.id < b.id where a.start_date <= coalesce(b.end_date, date '9999-12-31') and b.start_date <= coalesce(a.end_date, date '9999-12-31')`,
    hints: ['Періоди перетинаються, якщо a.start <= b.end і b.start <= a.end.', 'NULL у end_date замініть далекою датою через coalesce.'],
  },
  {
    id: 'int-pareto',
    module,
    title: 'Парето: товари до 80% виторгу',
    fixture: 'shop',
    theory: 'Таблиці: order_items.',
    task: 'Виторг товару = sum(qty * price) по order_items. Виведіть product_id товарів, що входять у «групу A»: накопичений виторг ДО цього товару (сортування за виторгом спадно, потім product_id) менший за 80% загального.',
    starter: `select product_id
  from order_items
 group by product_id
 order by sum(qty * price) desc`,
    solution: `select product_id from (select product_id, sum(sum(qty * price)) over (order by sum(qty * price) desc, product_id) - sum(qty * price) as before_rev, sum(sum(qty * price)) over () as total from order_items group by product_id) t where before_rev < 0.8 * total`,
    hints: ['Віконна функція над агрегатом: sum(sum(qty * price)) over (order by …).', 'Накопичене «до» = накопичене − власний виторг.'],
  },
  {
    id: 'int-mom-growth',
    module,
    title: 'Зміна виручки до попереднього місяця',
    fixture: 'shop',
    theory: 'Таблиці: payments.',
    task: 'Для кожного місяця: month (YYYY-MM), total (сума платежів) і diff — різниця total з попереднім місяцем (NULL для першого). Сортування за month.',
    starter: `select to_char(paid_at, 'YYYY-MM') as month, sum(amount) as total, 0 as diff
  from payments
 group by to_char(paid_at, 'YYYY-MM')
 order by month`,
    solution: `select month, total, total - lag(total) over (order by month) as diff from (select to_char(paid_at, 'YYYY-MM') as month, sum(amount) as total from payments group by to_char(paid_at, 'YYYY-MM')) t order by month`,
    orderSensitive: true,
    hints: ['Спочатку згорніть до місяців у підзапиті, потім lag(total) over (order by month).'],
  },
  {
    id: 'int-top2-per-dept',
    module,
    title: 'Топ-2 зарплати у відділі з урахуванням рівних',
    fixture: 'hr',
    theory: 'Таблиці: employees.',
    task: 'У кожному відділі виведіть співробітників з двома найвищими унікальними зарплатами (рівні зарплати — всі): колонки dept_id, name. Співробітників без відділу ігноруйте.',
    starter: `select dept_id, name
  from employees
 where dept_id is not null
   and salary = (select max(salary) from employees)`,
    solution: `select dept_id, name from (select dept_id, name, dense_rank() over (partition by dept_id order by salary desc) as rk from employees where dept_id is not null) t where rk <= 2`,
    hints: ['dense_rank() over (partition by dept_id order by salary desc) не пропускає номери при рівних.', 'Відфільтруйте rk <= 2 у зовнішньому запиті.'],
  },
  {
    id: 'int-division',
    module,
    title: 'Реляційне ділення: усі проєкти свого відділу',
    fixture: 'hr',
    theory: 'Таблиці: employees, projects, emp_projects.',
    task: 'Знайдіть співробітників, що брали участь у ВСІХ проєктах свого відділу (проєкти інших відділів не рахуються; відділи без проєктів і співробітників без відділу ігноруйте): колонка id.',
    starter: `select ep.emp_id as id
  from emp_projects ep
 group by ep.emp_id
having count(distinct ep.project_id) = (select count(*) from projects)`,
    solution: `select e.id from employees e join emp_projects ep on ep.emp_id = e.id join projects p on p.id = ep.project_id and p.dept_id = e.dept_id group by e.id, e.dept_id having count(distinct p.id) = (select count(*) from projects x where x.dept_id = e.dept_id)`,
    hints: ['Рахуйте лише проєкти зі збігом p.dept_id = e.dept_id.', 'Порівняйте count(distinct p.id) з кількістю проєктів відділу.'],
  },
]
