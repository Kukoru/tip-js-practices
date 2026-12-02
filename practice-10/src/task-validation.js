import { ApiError } from './errors.js';

const PRIORITIES = new Set(['low', 'medium', 'high']);
const POST_FIELDS = ['title', 'priority', 'categoryId'];
const PATCH_FIELDS = ['title', 'priority', 'categoryId', 'completed'];

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validateTaskInput(value, { partial = false, categoryIds } = {}) {
  if (!isPlainObject(value)) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Тело запроса должно быть JSON-объектом.', {
      body: 'Тело должно быть объектом.',
    });
  }

  const details = Object.create(null);
  const allowed = partial ? PATCH_FIELDS : POST_FIELDS;

  for (const key of Object.keys(value)) {
    if (!allowed.includes(key)) details[key] = 'Неизвестное поле.';
  }

  if (partial && Object.keys(value).every(k => !allowed.includes(k))) {
    details.body = 'PATCH должен содержать хотя бы одно поле.';
  }

  if (Object.hasOwn(value, 'title')) {
    if (typeof value.title !== 'string') {
      details.title = 'Название должно быть строкой.';
    } else {
      const trimmed = value.title.trim();
      if (trimmed.length < 1 || trimmed.length > 100) {
        details.title = 'Название должно быть от 1 до 100 символов.';
      }
    }
  } else if (!partial) {
    details.title = 'Название обязательно.';
  }

  if (Object.hasOwn(value, 'priority')) {
    if (!PRIORITIES.has(value.priority)) {
      details.priority = 'Приоритет должен быть low, medium или high.';
    }
  } else if (!partial) {
    details.priority = 'Приоритет обязателен.';
  }

  if (Object.hasOwn(value, 'categoryId')) {
    const cat = value.categoryId;
    if (!Number.isSafeInteger(cat) || cat <= 0 || !categoryIds?.has(cat)) {
      details.categoryId = 'Неизвестная категория.';
    }
  } else if (!partial) {
    details.categoryId = 'Категория обязательна.';
  }

  if (Object.hasOwn(value, 'completed') && typeof value.completed !== 'boolean') {
    details.completed = 'completed должен быть boolean.';
  }

  if (Object.hasOwn(value, 'id')) {
    details.id = 'id назначается сервером.';
  }

  if (Object.keys(details).length > 0) {
    throw new ApiError(400, 'VALIDATION_ERROR', 'Данные не прошли проверку.', details);
  }

  const result = {};
  for (const key of allowed) {
    if (Object.hasOwn(value, key)) result[key] = key === 'title' ? value.title.trim() : value[key];
  }
  return result;
}