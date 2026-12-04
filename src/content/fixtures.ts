export const FIXTURES: Record<string, string> = {
  sodu: `
    create table org_struct (id int primary key, parent_id int, name text, subdiv_type text);
    insert into org_struct values
      (1, null, 'Головне управління', 'DEPT'),
      (2, 1, 'Центр А', 'CENTER'),
      (3, 1, 'Центр Б', 'CENTER'),
      (4, 2, 'Частина 1', 'UNIT'),
      (5, 2, 'Частина 2', 'UNIT'),
      (6, 3, 'Частина 3', 'UNIT');
    create table crews (id int primary key, org_id int, name text, status text);
    insert into crews values
      (1, 4, 'Караул 1', 'ON_DUTY'), (2, 4, 'Караул 2', 'OFF'),
      (3, 5, 'Караул 3', 'ON_DUTY'), (4, 6, 'Караул 4', 'ON_DUTY'),
      (5, 6, 'Караул 5', 'OFF');
    create table crew_staff (id int primary key, crew_id int, full_name text, rank text, date_till date);
    insert into crew_staff values
      (1, 1, 'Іваненко І.', 'майор', null),
      (2, 1, 'Петренко П.', null, null),
      (3, 2, 'Сидоренко С.', 'капітан', '2026-01-01'),
      (4, 3, 'Коваль К.', null, null),
      (5, 4, 'Мельник М.', 'лейтенант', null);
    insert into crew_staff values
      (6, 1, 'Бондар Б.', 'сержант', '2099-12-31'),
      (7, 3, 'Гнатюк Г.', 'майор', null),
      (8, 4, 'Шевчук Ш.', null, '2020-06-30'),
      (9, 2, 'Ткачук Т.', 'лейтенант', null);
    create table vehicles (id int primary key, crew_id int, plate text, vtype text, fuel_pct int);
    insert into vehicles values
      (1, 1, 'AA1001BB', 'АЦ', 80), (2, 1, 'AA1002BB', 'АЛ', null),
      (3, 2, 'AA1003BB', 'АЦ', 35), (4, 3, 'AA1004BB', 'АЦ', 100),
      (5, 4, 'AA1005BB', 'АЛ', 10), (6, null, 'AA1006BB', 'АЦ', 60);
    create table guard_orders (id int primary key, org_id int, order_date date, persons_number int, status text);
    insert into guard_orders values
      (1, 4, '2026-03-01', 12, 'ACTIVE'), (2, 4, '2026-03-02', 10, 'ACTIVE'),
      (3, 5, '2026-03-01', 8, 'CLOSED'), (4, 5, '2026-03-05', null, 'ACTIVE'),
      (5, 6, '2026-04-01', 15, 'CLOSED'), (6, 6, '2026-04-02', 14, 'ACTIVE'),
      (7, 4, '2026-04-03', 11, 'CLOSED');
    create table emergency_events (id int primary key, org_id int, payload text);
    insert into emergency_events values
      (1, 4, '{"type":"FIRE","priority":2,"address":{"city":"Київ"},"units":[{"crew":1,"people":4},{"crew":2,"people":3}]}'),
      (2, 5, '{"type":"RESCUE","priority":1,"address":{"city":"Львів"},"units":[{"crew":3,"people":5}]}'),
      (3, 6, '{"type":"FIRE","priority":null,"address":{"city":"Одеса"},"units":[]}'),
      (4, 4, '{"type":"FLOOD","priority":3,"address":{"city":"Київ"},"units":[{"crew":1,"people":2},{"crew":4,"people":6},{"crew":3,"people":2}]}');
  `,  shop: `
    create table categories (id int primary key, parent_id int, name text);
    insert into categories values
      (1, null, 'Електроніка'), (2, 1, 'Смартфони'), (3, 1, 'Ноутбуки'),
      (4, 1, 'Аксесуари'), (5, null, 'Книги'), (6, null, 'Іграшки');
    create table customers (id int primary key, name text, city text, email text, created_at date);
    insert into customers values
      (1, 'Олена', 'Київ', 'olena@mail.com', '2025-11-02'),
      (2, 'Андрій', 'Львів', 'andriy@mail.com', '2025-12-15'),
      (3, 'Марія', 'Київ', 'maria@mail.com', '2026-01-10'),
      (4, 'Тарас', 'Одеса', null, '2026-01-20'),
      (5, 'Ірина', null, 'iryna@mail.com', '2026-02-01'),
      (6, 'Богдан', 'Львів', 'bohdan@mail.com', '2026-02-14'),
      (7, 'Олена К.', 'Харків', 'Olena@Mail.com', '2026-03-01'),
      (8, 'Софія', 'Київ', 'sofia@mail.com', '2026-03-20');
    create table products (id int primary key, category_id int, name text, price numeric(10,2), stock int);
    insert into products values
      (1, 2, 'Phone X', 30000, 5), (2, 2, 'Phone Lite', 12000, 0),
      (3, 3, 'Laptop Pro', 55000, 2), (4, 3, 'Laptop Air', 40000, 4),
      (5, 4, 'Чохол', 500, 100), (6, 4, 'Зарядка', 900, 40),
      (7, 4, 'Навушники', 3000, 12), (8, 5, 'SQL для всіх', 450, 30),
      (9, 5, 'Алгоритми', 700, 0), (10, null, 'Подарунковий сертифікат', 1000, 999);
    create table orders (id int primary key, customer_id int, order_date date, status text);
    insert into orders values
      (1, 1, '2026-01-05', 'SHIPPED'), (2, 1, '2026-02-10', 'SHIPPED'),
      (3, 2, '2026-01-15', 'PAID'), (4, 3, '2026-01-20', 'CANCELLED'),
      (5, 3, '2026-02-02', 'SHIPPED'), (6, 3, '2026-03-11', 'NEW'),
      (7, 4, '2026-02-20', 'PAID'), (8, 5, '2026-03-01', 'SHIPPED'),
      (9, 1, '2026-03-15', 'PAID'), (10, 7, '2026-03-18', 'NEW'),
      (11, 2, '2026-04-01', 'SHIPPED'), (12, 4, '2026-04-02', 'CANCELLED'),
      (13, 5, '2026-04-10', 'PAID'), (14, 1, '2026-04-12', 'NEW');
    create table order_items (order_id int, product_id int, qty int, price numeric(10,2));
    insert into order_items values
      (1, 1, 1, 30000), (1, 5, 2, 500),
      (2, 7, 1, 3000), (2, 8, 1, 450),
      (3, 3, 1, 55000),
      (4, 2, 1, 12000),
      (5, 4, 1, 40000), (5, 6, 1, 900), (5, 5, 1, 500),
      (6, 8, 3, 450),
      (7, 1, 1, 28000), (7, 7, 2, 3000),
      (8, 9, 2, 700), (8, 8, 1, 450),
      (9, 6, 2, 900),
      (10, 2, 1, 12000),
      (11, 7, 1, 3000), (11, 5, 4, 500),
      (12, 3, 1, 55000),
      (13, 10, 1, 1000), (13, 9, 1, 700),
      (14, 4, 1, 40000);
    create table payments (id int primary key, order_id int, amount numeric(10,2), paid_at date, method text);
    insert into payments values
      (1, 1, 31000, '2026-01-05', 'CARD'), (2, 2, 3450, '2026-02-10', 'CARD'),
      (3, 3, 30000, '2026-01-15', 'CARD'), (4, 3, 25000, '2026-01-20', 'CASH'),
      (5, 5, 41400, '2026-02-03', 'CARD'), (6, 7, 34000, '2026-02-21', 'CASH'),
      (7, 8, 1850, '2026-03-01', 'CARD'), (8, 9, 1800, '2026-03-16', 'CARD'),
      (9, 11, 5000, '2026-04-01', 'CARD'), (10, 13, 1000, '2026-04-10', 'CASH');
  `,
  hr: `
    create table departments (id int primary key, name text, location text);
    insert into departments values
      (1, 'Розробка', 'Київ'), (2, 'Продажі', 'Львів'), (3, 'HR', 'Київ'),
      (4, 'Фінанси', 'Київ'), (5, 'Логістика', 'Одеса');
    create table employees (id int primary key, name text, dept_id int, manager_id int, job text, salary int, commission_pct numeric(3,2), hire_date date);
    insert into employees values
      (1, 'Коваленко', null, null, 'CEO', 120000, null, '2018-01-15'),
      (2, 'Бойко', 1, 1, 'CTO', 95000, null, '2019-03-01'),
      (3, 'Ткаченко', 1, 2, 'Senior Dev', 70000, null, '2020-06-10'),
      (4, 'Кравчук', 1, 2, 'Senior Dev', 70000, null, '2021-02-01'),
      (5, 'Олійник', 1, 3, 'Middle Dev', 50000, null, '2022-09-12'),
      (6, 'Шевченко', 1, 3, 'Junior Dev', 30000, null, '2024-01-08'),
      (7, 'Поліщук', 2, 1, 'Head of Sales', 80000, 0.10, '2019-07-20'),
      (8, 'Лисенко', 2, 7, 'Sales', 40000, 0.05, '2021-11-03'),
      (9, 'Мороз', 2, 7, 'Sales', 85000, 0.05, '2020-04-15'),
      (10, 'Савченко', 2, 7, 'Sales', 40000, null, '2023-05-30'),
      (11, 'Руденко', 3, 1, 'HR Lead', 55000, null, '2020-01-10'),
      (12, 'Карпенко', 3, 11, 'Recruiter', 35000, null, '2023-08-01'),
      (13, 'Гончаренко', 4, 1, 'CFO', 90000, null, '2019-01-05'),
      (14, 'Яковенко', 4, 13, 'Accountant', 45000, null, '2022-03-14');
    create table salary_history (emp_id int, salary int, from_date date);
    insert into salary_history values
      (3, 50000, '2020-06-10'), (3, 60000, '2022-01-01'), (3, 70000, '2024-01-01'),
      (4, 55000, '2021-02-01'), (4, 70000, '2023-07-01'),
      (5, 35000, '2022-09-12'), (5, 45000, '2023-09-01'), (5, 42000, '2024-03-01'), (5, 50000, '2025-01-01'),
      (8, 40000, '2021-11-03'),
      (9, 60000, '2020-04-15'), (9, 85000, '2025-06-01'),
      (12, 30000, '2023-08-01'), (12, 35000, '2024-08-01');
    create table projects (id int primary key, name text, dept_id int, budget int, start_date date, end_date date);
    insert into projects values
      (1, 'Портал', 1, 500000, '2025-01-01', '2025-12-31'),
      (2, 'Мобільний застосунок', 1, 800000, '2025-06-01', null),
      (3, 'CRM', 2, 300000, '2025-03-01', '2025-09-30'),
      (4, 'Онбординг', 3, 50000, '2026-01-01', null),
      (5, 'Аудит', 4, 120000, '2025-10-01', '2026-02-28'),
      (6, 'Склад 2.0', 5, 200000, '2026-03-01', null);
    create table emp_projects (emp_id int, project_id int, role text, hours int);
    insert into emp_projects values
      (2, 1, 'Lead', 200), (3, 1, 'Dev', 900), (5, 1, 'Dev', 700),
      (3, 2, 'Lead', 400), (4, 2, 'Dev', 1100), (6, 2, 'Dev', 600),
      (7, 3, 'Lead', 150), (8, 3, 'User', 120), (9, 3, 'User', 80), (4, 3, 'Dev', 300),
      (11, 4, 'Lead', 100), (12, 4, 'Dev', 60),
      (13, 5, 'Lead', 90), (14, 5, 'Dev', 300);
  `,
  events: `
    create table users (id int primary key, name text, country text, plan text, signup_date date);
    insert into users values
      (1, 'anna', 'UA', 'PRO', '2026-03-01'), (2, 'bohdan', 'UA', 'FREE', '2026-03-01'),
      (3, 'carl', 'DE', 'FREE', '2026-03-02'), (4, 'dana', 'PL', 'PRO', '2026-03-03'),
      (5, 'egor', 'UA', 'FREE', '2026-03-05'), (6, 'fiona', 'DE', null, '2026-03-06');
    create table sessions (id int primary key, user_id int, started_at timestamp, ended_at timestamp, device text);
    insert into sessions values
      (1, 1, '2026-03-01 09:00', '2026-03-01 09:40', 'web'),
      (2, 1, '2026-03-02 10:00', '2026-03-02 10:05', 'mobile'),
      (3, 1, '2026-03-03 08:30', '2026-03-03 09:45', 'web'),
      (4, 1, '2026-03-05 20:00', '2026-03-05 20:20', 'web'),
      (5, 2, '2026-03-01 12:00', '2026-03-01 12:03', 'mobile'),
      (6, 2, '2026-03-02 12:00', null, 'mobile'),
      (7, 3, '2026-03-02 15:00', '2026-03-02 16:30', 'web'),
      (8, 3, '2026-03-03 15:10', '2026-03-03 15:25', 'web'),
      (9, 3, '2026-03-04 15:20', '2026-03-04 15:50', 'web'),
      (10, 3, '2026-03-05 18:00', '2026-03-05 18:10', 'mobile'),
      (11, 4, '2026-03-03 11:00', '2026-03-03 11:30', 'web'),
      (12, 4, '2026-03-06 11:00', '2026-03-06 11:45', 'web'),
      (13, 5, '2026-03-05 22:00', '2026-03-05 22:01', 'mobile');
    create table page_views (id int primary key, user_id int, ts timestamp, page text, props text);
    insert into page_views values
      (1, 1, '2026-03-01 09:01', 'home', '{"ref":"google"}'),
      (2, 1, '2026-03-01 09:05', 'product', '{"product_id":10}'),
      (3, 1, '2026-03-01 09:10', 'cart', '{"items":1}'),
      (4, 1, '2026-03-01 09:12', 'checkout', '{"amount":1200,"currency":"UAH"}'),
      (5, 2, '2026-03-01 12:01', 'home', '{"ref":"facebook"}'),
      (6, 2, '2026-03-01 12:02', 'product', '{"product_id":11}'),
      (7, 2, '2026-03-01 12:02', 'product', '{"product_id":11}'),
      (8, 3, '2026-03-02 15:01', 'home', '{"ref":"google"}'),
      (9, 3, '2026-03-02 15:20', 'product', '{"product_id":10}'),
      (10, 3, '2026-03-02 15:40', 'cart', '{"items":2}'),
      (11, 4, '2026-03-03 11:01', 'home', '{}'),
      (12, 4, '2026-03-03 11:03', 'product', '{"product_id":12}'),
      (13, 4, '2026-03-03 11:10', 'cart', '{"items":1}'),
      (14, 4, '2026-03-03 11:15', 'checkout', '{"amount":450,"currency":"UAH"}'),
      (15, 4, '2026-03-06 11:05', 'checkout', '{"amount":3000,"currency":"EUR"}'),
      (16, 5, '2026-03-05 22:00', 'home', '{"ref":"google"}'),
      (17, 1, '2026-03-03 08:31', 'home', null),
      (18, 3, '2026-03-04 15:21', 'product', '{"product_id":12}');
    create table activity (user_id int, day date);
    insert into activity values
      (1, '2026-03-01'), (1, '2026-03-02'), (1, '2026-03-03'), (1, '2026-03-05'), (1, '2026-03-06'),
      (2, '2026-03-01'), (2, '2026-03-02'),
      (3, '2026-03-02'), (3, '2026-03-03'), (3, '2026-03-04'), (3, '2026-03-05'),
      (4, '2026-03-03'), (4, '2026-03-06'),
      (5, '2026-03-05');
  `,
}
