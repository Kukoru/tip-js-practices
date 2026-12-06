-- Каждый запрос должен завершаться ; и содержать явный ORDER BY.
-- Заменить исключение семью запросами из раздела 7 методички.
-- Q1: все задачи с названием категории, порядок t.id
SELECT t.id, t.title, c.name AS category_name
FROM public.tasks t
JOIN public.categories c ON t.category_id = c.id
ORDER BY t.id;

-- Q2: невыполненные high в категории 2 (id 4, 34)
SELECT t.id
FROM public.tasks t
WHERE t.completed = false
  AND t.priority = 'high'
  AND t.category_id = 2
ORDER BY t.id;

-- Q3: поиск ПРОВЕР без учёта регистра (id 7, 16)
SELECT t.id
FROM public.tasks t
WHERE t.title ILIKE '%ПРОВЕР%'
ORDER BY t.id;

-- Q4: число задач в каждой категории, включая пустые
SELECT c.id, c.name, count(t.id) AS task_count
FROM public.categories c
LEFT JOIN public.tasks t ON t.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- Q5: число выполненных и невыполненных задач по категориям
SELECT c.id, c.name,
       count(*) FILTER (WHERE t.completed) AS done,
       count(*) FILTER (WHERE NOT t.completed) AS not_done
FROM public.categories c
LEFT JOIN public.tasks t ON t.category_id = c.id
GROUP BY c.id, c.name
ORDER BY c.id;

-- Q6: категории, у которых не менее 4 задач
SELECT c.id, c.name, count(t.id) AS cnt
FROM public.categories c
JOIN public.tasks t ON t.category_id = c.id
GROUP BY c.id, c.name
HAVING count(t.id) >= 4
ORDER BY c.id;

-- Q7: задача id 4; category_id вывести как "categoryId"
SELECT t.id, t.title, t.completed, t.priority, t.category_id AS "categoryId"
FROM public.tasks t
WHERE t.id = 4;
DO $$ BEGIN RAISE EXCEPTION 'TODO: реализовать Q1–Q7'; END $$;
