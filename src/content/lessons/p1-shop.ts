import type { Lesson } from '../../model/types'

const module = 'P1 · Практикум: Shop'

const base = { module, fixture: 'shop' }

export const P1: Lesson[] = [
  {
    ...base,
    id: 'shop-city-null',
    title: 'Клієнти за містами',
    theory: 'Таблиці: customers.',
    task: 'Скільки клієнтів у кожному місті? Виведіть city і cnt; якщо місто не вказане — покажіть «невідомо».',
    starter: `select city, count(*) as cnt
  from customers
 group by city`,
    solution: `select nvl(city, 'невідомо') as city, count(*) as cnt from customers group by nvl(city, 'невідомо')`,
    hints: ['nvl(city, \'невідомо\') — і в SELECT, і в GROUP BY'],
  },
  {
    ...base,
    id: 'shop-no-orders',
    title: 'Клієнти без замовлень',
    theory: 'Таблиці: customers, orders.',
    task: 'Знайдіть клієнтів, які жодного разу не робили замовлень. Виведіть id і name.',
    starter: `select c.id, c.name
  from customers c
  join orders o on o.customer_id = c.id
 where o.id is null`,
    solution: `select c.id, c.name from customers c left join orders o on o.customer_id = c.id where o.id is null`,
    hints: ['INNER JOIN відкидає клієнтів без замовлень — потрібен LEFT JOIN', 'Фільтр: o.id is null'],
  },
  {
    ...base,
    id: 'shop-dup-email',
    title: 'Дублікати email',
    theory: 'Таблиці: customers.',
    task: 'Знайдіть email, що повторюються без урахування регістру. Виведіть email (у нижньому регістрі) і cnt.',
    starter: `select email, count(*) as cnt
  from customers
 group by email
having count(*) > 1`,
    solution: `select lower(email) as email, count(*) as cnt from customers group by lower(email) having count(*) > 1`,
    hints: ['Групуйте за lower(email)'],
  },
  {
    ...base,
    id: 'shop-empty-categories',
    title: 'Категорії без товарів',
    theory: 'Таблиці: categories, products.',
    task: 'Знайдіть категорії, до яких напряму не прив’язано жодного товару. Виведіть id і name.',
    starter: `select id, name
  from categories
 where id not in (select category_id from products)`,
    solution: `select c.id, c.name from categories c where not exists (select 1 from products p where p.category_id = c.id)`,
    hints: ['У products.category_id є NULL — NOT IN з NULL не поверне нічого', 'Використайте NOT EXISTS'],
  },
  {
    ...base,
    id: 'shop-revenue-category',
    title: 'Виручка за категоріями',
    theory: 'Таблиці: categories, products, order_items, orders.',
    task: 'Виручка (SUM(qty*price)) за категоріями товарів без скасованих замовлень (status = \'CANCELLED\'). Виведіть category (name) і revenue.',
    starter: `select c.name as category, sum(oi.qty * oi.price) as revenue
  from order_items oi
  join products p on p.id = oi.product_id
  join categories c on c.id = p.category_id
 group by c.name`,
    solution: `select c.name as category, sum(oi.qty * oi.price) as revenue from order_items oi join orders o on o.id = oi.order_id join products p on p.id = oi.product_id join categories c on c.id = p.category_id where o.status <> 'CANCELLED' group by c.name`,
    hints: ['Додайте JOIN orders і умову o.status <> \'CANCELLED\''],
  },
  {
    ...base,
    id: 'shop-avg-order',
    title: 'Середній чек',
    theory: 'Таблиці: orders, order_items.',
    task: 'Середня сума замовлення без скасованих, округлена до 2 знаків. Виведіть одну колонку avg_total.',
    starter: `select round(avg(oi.qty * oi.price), 2) as avg_total
  from order_items oi`,
    solution: `select round(avg(s.total), 2) as avg_total from (select oi.order_id, sum(oi.qty * oi.price) as total from order_items oi join orders o on o.id = oi.order_id where o.status <> 'CANCELLED' group by oi.order_id) s`,
    hints: ['Спочатку підрахуйте суму кожного замовлення в підзапиті, потім усередніть', 'AVG по рядках order_items дає середню позицію, а не чек'],
  },
  {
    ...base,
    id: 'shop-monthly-revenue',
    title: 'Виручка по місяцях',
    theory: 'Таблиці: orders, order_items.',
    task: 'Виручка за місяцями без скасованих замовлень. Виведіть month (формат YYYY-MM) і revenue. Сортування за month.',
    starter: `select to_char(o.order_date, 'YYYY-MM') as month, sum(oi.qty * oi.price) as revenue
  from orders o
  join order_items oi on oi.order_id = o.id
 group by to_char(o.order_date, 'YYYY-MM')
 order by month`,
    solution: `select to_char(o.order_date, 'YYYY-MM') as month, sum(oi.qty * oi.price) as revenue from orders o join order_items oi on oi.order_id = o.id where o.status <> 'CANCELLED' group by to_char(o.order_date, 'YYYY-MM') order by month`,
    orderSensitive: true,
    hints: ['to_char(order_date, \'YYYY-MM\')', 'where status <> \'CANCELLED\''],
  },
  {
    ...base,
    id: 'shop-repeat-customers',
    title: 'Постійні клієнти',
    theory: 'Таблиці: customers, orders.',
    task: 'Клієнти з двома і більше нескасованими замовленнями. Виведіть name і cnt (кількість таких замовлень).',
    starter: `select c.name, count(*) as cnt
  from customers c
  join orders o on o.customer_id = c.id
 group by c.id, c.name
having count(*) >= 2`,
    solution: `select c.name, count(*) as cnt from customers c join orders o on o.customer_id = c.id where o.status <> 'CANCELLED' group by c.id, c.name having count(*) >= 2`,
    hints: ['Скасовані відсікаються у WHERE, до групування', 'Умова на кількість — у HAVING'],
  },
  {
    ...base,
    id: 'shop-first-order',
    title: 'Перше замовлення клієнта',
    theory: 'Таблиці: customers, orders.',
    task: 'Для кожного клієнта з нескасованими замовленнями знайдіть найраніше з них (за order_date, при рівності — менший id). Виведіть name, order_id, order_date.',
    starter: `select c.name, o.id as order_id, o.order_date
  from customers c
  join orders o on o.customer_id = c.id`,
    solution: `select name, order_id, order_date from (select c.name, o.id as order_id, o.order_date, row_number() over (partition by c.id order by o.order_date, o.id) as rn from customers c join orders o on o.customer_id = c.id where o.status <> 'CANCELLED') x where rn = 1`,
    hints: ['row_number() over (partition by c.id order by o.order_date, o.id)', 'Залиште rn = 1 у зовнішньому запиті'],
  },
  {
    ...base,
    id: 'shop-category-share',
    title: 'Частка категорій у виручці',
    theory: 'Таблиці: categories, products, order_items, orders.',
    task: 'Частка кожної категорії в сумарній виручці по категоріях (без скасованих замовлень), у відсотках з округленням до 1 знака. Виведіть category (name) і pct.',
    starter: `select c.name as category,
       round(100 * sum(oi.qty * oi.price) / (select sum(qty * price) from order_items), 1) as pct
  from order_items oi
  join orders o on o.id = oi.order_id
  join products p on p.id = oi.product_id
  join categories c on c.id = p.category_id
 where o.status <> 'CANCELLED'
 group by c.name`,
    solution: `select c.name as category, round(100 * sum(oi.qty * oi.price) / sum(sum(oi.qty * oi.price)) over (), 1) as pct from order_items oi join orders o on o.id = oi.order_id join products p on p.id = oi.product_id join categories c on c.id = p.category_id where o.status <> 'CANCELLED' group by c.name`,
    hints: ['Знаменник — сума виручок тих самих категорій: sum(sum(...)) over ()', 'Загальна сума по order_items включає скасовані та товар без категорії'],
  },
  {
    ...base,
    id: 'shop-rollup-parent',
    title: 'Виручка за головними категоріями',
    theory: 'Таблиці: categories (parent_id), products, order_items, orders.',
    task: 'Виручка без скасованих замовлень, зведена до верхнього рівня: підкатегорії рахуються у батьківську. Виведіть top_category і revenue.',
    starter: `select par.name as top_category, sum(oi.qty * oi.price) as revenue
  from order_items oi
  join orders o on o.id = oi.order_id
  join products p on p.id = oi.product_id
  join categories c on c.id = p.category_id
  join categories par on par.id = c.parent_id
 where o.status <> 'CANCELLED'
 group by par.name`,
    solution: `select coalesce(par.name, c.name) as top_category, sum(oi.qty * oi.price) as revenue from order_items oi join orders o on o.id = oi.order_id join products p on p.id = oi.product_id join categories c on c.id = p.category_id left join categories par on par.id = c.parent_id where o.status <> 'CANCELLED' group by coalesce(par.name, c.name)`,
    hints: ['Самоз’єднання categories; для верхніх категорій батька немає — LEFT JOIN', 'coalesce(par.name, c.name)'],
  },
  {
    ...base,
    id: 'shop-over-customer-avg',
    title: 'Замовлення вище середнього клієнта',
    theory: 'Таблиці: orders, order_items.',
    task: 'Знайдіть нескасовані замовлення, сума яких строго більша за середню суму нескасованих замовлень цього ж клієнта. Виведіть order_id, customer_id, total.',
    starter: `with t as (
  select o.id as order_id, o.customer_id, sum(oi.qty * oi.price) as total
    from orders o join order_items oi on oi.order_id = o.id
   where o.status <> 'CANCELLED'
   group by o.id, o.customer_id)
select order_id, customer_id, total
  from t
 where total > (select avg(total) from t)`,
    solution: `with t as (select o.id as order_id, o.customer_id, sum(oi.qty * oi.price) as total from orders o join order_items oi on oi.order_id = o.id where o.status <> 'CANCELLED' group by o.id, o.customer_id) select order_id, customer_id, total from t where total > (select avg(t2.total) from t t2 where t2.customer_id = t.customer_id)`,
    hints: ['Корельований підзапит: середнє по t2.customer_id = t.customer_id', 'Або avg(total) over (partition by customer_id)'],
  },
  {
    ...base,
    id: 'shop-underpaid',
    title: 'Недоплачені замовлення',
    theory: 'Таблиці: orders, order_items, payments.',
    task: 'Нескасовані замовлення, оплачені не повністю (включно з зовсім неоплаченими). Виведіть order_id, total, paid (0, якщо оплат немає) і debt = total - paid.',
    starter: `with t as (
  select o.id as order_id, sum(oi.qty * oi.price) as total
    from orders o join order_items oi on oi.order_id = o.id
   where o.status <> 'CANCELLED'
   group by o.id),
p as (
  select order_id, sum(amount) as paid from payments group by order_id)
select t.order_id, t.total, p.paid, t.total - p.paid as debt
  from t join p on p.order_id = t.order_id
 where t.total > p.paid`,
    solution: `with t as (select o.id as order_id, sum(oi.qty * oi.price) as total from orders o join order_items oi on oi.order_id = o.id where o.status <> 'CANCELLED' group by o.id), p as (select order_id, sum(amount) as paid from payments group by order_id) select t.order_id, t.total, nvl(p.paid, 0) as paid, t.total - nvl(p.paid, 0) as debt from t left join p on p.order_id = t.order_id where t.total > nvl(p.paid, 0)`,
    hints: ['Агрегуйте позиції й платежі окремо — інакше JOIN розмножить рядки', 'LEFT JOIN + nvl(p.paid, 0) для неоплачених'],
  },
  {
    ...base,
    id: 'shop-top2-products',
    title: 'Топ-2 товари категорії',
    theory: 'Таблиці: categories, products, order_items, orders.',
    task: 'У кожній категорії знайдіть 2 товари з найбільшою виручкою (без скасованих замовлень). Виведіть category, product (name) і revenue.',
    starter: `select c.name as category, p.name as product, sum(oi.qty * oi.price) as revenue
  from order_items oi
  join orders o on o.id = oi.order_id
  join products p on p.id = oi.product_id
  join categories c on c.id = p.category_id
 where o.status <> 'CANCELLED'
 group by c.name, p.name`,
    solution: `select category, product, revenue from (select c.name as category, p.name as product, sum(oi.qty * oi.price) as revenue, row_number() over (partition by c.id order by sum(oi.qty * oi.price) desc) as rn from order_items oi join orders o on o.id = oi.order_id join products p on p.id = oi.product_id join categories c on c.id = p.category_id where o.status <> 'CANCELLED' group by c.id, c.name, p.id, p.name) x where rn <= 2`,
    hints: ['row_number() over (partition by c.id order by sum(...) desc) у запиті з GROUP BY', 'Відфільтруйте rn <= 2 у зовнішньому запиті'],
  },
]
