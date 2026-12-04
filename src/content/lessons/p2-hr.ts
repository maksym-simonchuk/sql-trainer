import type { Lesson } from '../../model/types'

const module = 'P2 · Практикум: HR'

export const P2: Lesson[] = [
  {
    id: 'hr-second-salary',
    module,
    title: 'Друга найвища зарплата',
    fixture: 'hr',
    theory: 'Таблиці: employees.',
    task: 'Виведіть другу найвищу унікальну зарплату: одна колонка salary.',
    starter: `select max(salary) as salary
  from employees`,
    solution: `select max(salary) as salary from employees where salary < (select max(salary) from employees)`,
    hints: ['Спочатку знайдіть максимум підзапитом', 'Тоді max серед salary, що менші за нього'],
  },
  {
    id: 'hr-total-comp',
    module,
    title: 'Повна компенсація з комісійними',
    fixture: 'hr',
    theory: 'Таблиці: employees.',
    task: 'Для відділу dept_id = 2 виведіть name і total = salary * (1 + commission_pct), округлене до цілого. Де commission_pct NULL — вважайте 0.',
    starter: `select name, round(salary * (1 + commission_pct)) as total
  from employees
 where dept_id = 2`,
    solution: `select name, round(salary * (1 + nvl(commission_pct, 0))) as total from employees where dept_id = 2`,
    hints: ['NULL у арифметиці дає NULL', 'nvl(commission_pct, 0)'],
  },
  {
    id: 'hr-empty-dept',
    module,
    title: 'Відділ без працівників',
    fixture: 'hr',
    theory: 'Таблиці: departments, employees.',
    task: 'Виведіть name відділів, у яких немає жодного працівника.',
    starter: `select d.name
  from departments d
  join employees e on e.dept_id = d.id`,
    solution: `select d.name from departments d left join employees e on e.dept_id = d.id where e.id is null`,
    hints: ['LEFT JOIN залишає відділи без пар', 'Відфільтруйте e.id IS NULL'],
  },
  {
    id: 'hr-no-projects',
    module,
    title: 'Працівники поза проєктами',
    fixture: 'hr',
    theory: 'Таблиці: employees, emp_projects.',
    task: 'Виведіть name працівників, які не беруть участі в жодному проєкті.',
    starter: `select e.name
  from employees e
  left join emp_projects ep on ep.emp_id = e.id`,
    solution: `select e.name from employees e where e.id not in (select emp_id from emp_projects)`,
    hints: ['NOT IN (select emp_id from emp_projects)', 'або LEFT JOIN + ep.emp_id IS NULL'],
  },
  {
    id: 'hr-above-manager',
    module,
    title: 'Заробляє більше за керівника',
    fixture: 'hr',
    theory: 'Таблиці: employees (self-join: manager_id → id).',
    task: 'Виведіть name працівників, чия зарплата вища за зарплату їхнього безпосереднього керівника.',
    starter: `select e.name
  from employees e
  join employees m on m.id = e.manager_id`,
    solution: `select e.name from employees e join employees m on m.id = e.manager_id where e.salary > m.salary`,
    hints: ['Таблиця employees двічі: e — працівник, m — керівник', 'where e.salary > m.salary'],
  },
  {
    id: 'hr-dept-stats',
    module,
    title: 'Штат і середня зарплата по відділах',
    fixture: 'hr',
    theory: 'Таблиці: departments, employees.',
    task: 'Для КОЖНОГО відділу (навіть порожнього) виведіть name, cnt — кількість працівників, avg_salary — середня зарплата, округлена до цілого (0, якщо працівників нема).',
    starter: `select d.name, count(*) as cnt, round(avg(e.salary)) as avg_salary
  from departments d
  join employees e on e.dept_id = d.id
 group by d.id, d.name`,
    solution: `select d.name, count(e.id) as cnt, nvl(round(avg(e.salary)), 0) as avg_salary from departments d left join employees e on e.dept_id = d.id group by d.id, d.name`,
    hints: ['LEFT JOIN, щоб не втратити порожній відділ', 'count(e.id), а не count(*) — NULL не рахується', 'nvl(…, 0) для порожнього відділу'],
  },
  {
    id: 'hr-active-projects',
    module,
    title: 'Активні проєкти та години',
    fixture: 'hr',
    theory: 'Таблиці: projects, emp_projects. Активний проєкт — end_date IS NULL.',
    task: 'Для активних проєктів виведіть name і total_hours — сума hours усіх учасників (0, якщо учасників нема).',
    starter: `select p.name, sum(ep.hours) as total_hours
  from projects p
  join emp_projects ep on ep.project_id = p.id
 where p.end_date is null
 group by p.id, p.name`,
    solution: `select p.name, nvl(sum(ep.hours), 0) as total_hours from projects p left join emp_projects ep on ep.project_id = p.id where p.end_date is null group by p.id, p.name`,
    hints: ['INNER JOIN губить проєкт без учасників', 'nvl(sum(ep.hours), 0)'],
  },
  {
    id: 'hr-min-per-dept',
    module,
    title: 'Найменш оплачувані у відділі (з нічиїми)',
    fixture: 'hr',
    theory: 'Таблиці: employees. Працівники без відділу (dept_id IS NULL) не враховуються.',
    task: 'Виведіть name, dept_id, salary для працівників, чия зарплата найнижча у їхньому відділі. Якщо таких кілька — виведіть усіх.',
    starter: `select dept_id, min(salary) as salary
  from employees
 group by dept_id`,
    solution: `select e.name, e.dept_id, e.salary from employees e where e.salary = (select min(x.salary) from employees x where x.dept_id = e.dept_id)`,
    hints: ['GROUP BY втрачає імена — потрібен корельований підзапит', 'where e.salary = (select min(x.salary) from employees x where x.dept_id = e.dept_id)'],
  },
  {
    id: 'hr-above-dept-avg',
    module,
    title: 'Зарплата вище середньої по відділу',
    fixture: 'hr',
    theory: 'Таблиці: employees. Працівники без відділу не враховуються.',
    task: 'Виведіть name і dept_id працівників із зарплатою вищою за середню зарплату їхнього відділу.',
    starter: `select name, dept_id
  from employees
 where salary > (select avg(salary) from employees)`,
    solution: `select e.name, e.dept_id from employees e where e.salary > (select avg(x.salary) from employees x where x.dept_id = e.dept_id)`,
    hints: ['Середнє має рахуватись по відділу, а не по всіх', 'Корельований підзапит: x.dept_id = e.dept_id'],
  },
  {
    id: 'hr-top-manager',
    module,
    title: 'Керівник із найбільшою командою',
    fixture: 'hr',
    theory: 'Таблиці: employees (manager_id → id).',
    task: 'Виведіть name керівника з найбільшою кількістю прямих підлеглих і cnt — їх кількість.',
    starter: `select m.name, count(*) as cnt
  from employees e
  join employees m on m.id = e.manager_id
 group by m.id, m.name`,
    solution: `select m.name, count(*) as cnt from employees e join employees m on m.id = e.manager_id group by m.id, m.name having count(*) = (select max(c) from (select count(*) as c from employees where manager_id is not null group by manager_id) t)`,
    hints: ['Згрупуйте підлеглих за керівником', 'HAVING count(*) = максимум серед цих кількостей (підзапит у підзапиті)'],
  },
  {
    id: 'hr-salary-cuts',
    module,
    title: 'Зниження зарплати через LAG',
    fixture: 'hr',
    theory: 'Таблиці: salary_history.',
    task: 'Знайдіть зниження зарплати: виведіть emp_id, from_date, diff — різниця salary з попередньою зарплатою того ж працівника (за from_date), лише де diff < 0.',
    starter: `select emp_id, from_date, salary - lag(salary) over (order by from_date) as diff
  from salary_history`,
    solution: `select emp_id, from_date, diff from (select emp_id, from_date, salary - lag(salary) over (partition by emp_id order by from_date) as diff from salary_history) t where diff < 0`,
    hints: ['lag(salary) over (partition by emp_id order by from_date)', 'Віконну функцію не можна у WHERE — обгорніть у підзапит'],
  },
  {
    id: 'hr-dense-lowest',
    module,
    title: 'П’ять найнижчих рівнів зарплати',
    fixture: 'hr',
    theory: 'Таблиці: employees.',
    task: 'Виведіть name, salary, rnk — DENSE_RANK за salary по зростанню — для всіх, у кого rnk ≤ 5. Сортування за rnk, name.',
    starter: `select name, salary, rnk
  from (select name, salary, rank() over (order by salary) as rnk from employees) t
 where rnk <= 5
 order by rnk, name`,
    solution: `select name, salary, rnk from (select name, salary, dense_rank() over (order by salary) as rnk from employees) t where rnk <= 5 order by rnk, name`,
    orderSensitive: true,
    hints: ['RANK залишає дірки після рівних значень, DENSE_RANK — ні', 'Фільтр по rnk — у зовнішньому запиті'],
  },
  {
    id: 'hr-cto-subordinates',
    module,
    title: 'Усі підлеглі CTO',
    fixture: 'hr',
    theory: 'Таблиці: employees (manager_id → id). CTO — id = 2.',
    task: 'Виведіть name усіх підлеглих CTO на будь-якому рівні вкладеності (самого CTO не включайте).',
    starter: `select name
  from employees
 where manager_id = 2`,
    solution: `select name from employees where level > 1 start with id = 2 connect by prior id = manager_id`,
    hints: ['START WITH id = 2 CONNECT BY PRIOR id = manager_id', 'level > 1 відсікає самого CTO'],
  },
]
