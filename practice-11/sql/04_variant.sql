-- Вариант 1: невыполненные задачи категории «Учёба» (categoryId = 1)
SELECT t.id, t.title
FROM public.tasks t
JOIN public.categories c ON t.category_id = c.id
WHERE t.completed = false
  AND c.name = 'Учёба'
ORDER BY t.id;
-- Ожидаемый результат: id 7 и 13
DO $$ BEGIN RAISE EXCEPTION 'TODO: индивидуальный вариант'; END $$;
