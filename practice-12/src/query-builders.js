import { notImplemented } from './errors.js';

export const taskColumns = `
  id,
  title,
  completed,
  priority,
  category_id AS "categoryId"`;

// В LIKE/ILIKE символы %, _ и \ имеют специальный смысл. API ПР10 выполнял
// буквальный поиск подстроки, поэтому перед добавлением % их нужно экранировать.
export function escapeLikePattern(value) {
  return value.replace(/[\\%_]/g, '\\$&');
}

// export function buildListTasksQuery(filters) {
//   const conditions = [];
//   const values = [];

//   if (filters.completed !== null) {
//     conditions.push('completed = $' + (values.length + 1));
//     values.push(filters.completed);
//   }
//   if (filters.priority !== null) {
//     conditions.push('priority = $' + (values.length + 1));
//     values.push(filters.priority);
//   }
//   if (filters.categoryId !== null) {
//     conditions.push('category_id = $' + (values.length + 1));
//     values.push(filters.categoryId);
//   }
//   if (filters.q) {
//     conditions.push("title ILIKE $" + (values.length + 1) + " ESCAPE '\\\\'");
//     values.push('%' + escapeLikePattern(filters.q) + '%');
//   }

//   const whereClause = conditions.length ? ' WHERE ' + conditions.join(' AND ') : '';
//   const text = `SELECT ${taskColumns} FROM public.tasks${whereClause} ORDER BY id`;

//   return { text, values };
// }

export function buildListTasksQuery(filters) {
  const conditions = [];
  const values = [];
  let paramIndex = 1;

  if (filters.completed !== null) {
    conditions.push(`completed = $${paramIndex}`);
    values.push(filters.completed);
    paramIndex++;
  }

  if (filters.priority !== null) {
    conditions.push(`priority = $${paramIndex}`);
    values.push(filters.priority);
    paramIndex++;
  }

  if (filters.categoryId !== null) {
    conditions.push(`category_id = $${paramIndex}`);
    values.push(filters.categoryId);
    paramIndex++;
  }

  if (filters.q) {
    conditions.push(`title ILIKE $${paramIndex} ESCAPE '\\'`);
    values.push('%' + escapeLikePattern(filters.q) + '%');
    paramIndex++;
  }
  
  const text = `SELECT ${taskColumns} FROM public.tasks` + 
             (conditions.length ? ` WHERE ${conditions.join(' AND ')}` : '') +
             ` ORDER BY id`;
  return { text, values };
}


export function buildUpdateTaskQuery(id, changes) {
  const setParts = [];
  const values = [];

  if (Object.hasOwn(changes, 'title')) {
    setParts.push('title = $' + (values.length + 1));
    values.push(changes.title);
  }
  if (Object.hasOwn(changes, 'completed')) {
    setParts.push('completed = $' + (values.length + 1));
    values.push(changes.completed);
  }
  if (Object.hasOwn(changes, 'priority')) {
    setParts.push('priority = $' + (values.length + 1));
    values.push(changes.priority);
  }
  if (Object.hasOwn(changes, 'categoryId')) {
    setParts.push('category_id = $' + (values.length + 1));
    values.push(changes.categoryId);
  }

  // if (setParts.length === 0) {
  //   throw new Error('No fields to update');
  // }

  if (setParts.length === 0) { 
    throw new Error( 'Нужно передать хотя бы одно поле для изменения.'); 
  }

  const text = `UPDATE public.tasks SET ${setParts.join(', ')} WHERE id = $${values.length + 1} RETURNING ${taskColumns}`;
  values.push(id);

  return { text, values };
}