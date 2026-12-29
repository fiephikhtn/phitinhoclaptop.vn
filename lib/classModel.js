// Class model for class / grade pages.
//
// Shapes used by `data/classes.js` and by the class / subject routes.
// Static-export friendly: pure schema/helper, no server runtime.

export const CLASS_MODEL_VERSION = 1;

/** @typedef {Object} Lesson
 * @property {{ vi: string, en: string }} title
 * @property {{ vi: string, en: string }} summary
 * @property {string} [file]
 */

/** @typedef {Object} Subject
 * @property {string} slug
 * @property {{ vi: string, en: string }} name
 */

/** @typedef {Object} Class
 * @property {string} id - Stable class id, e.g. "3"
 * @property {string} name - Display name, e.g. "Lớp 3" / "Grade 3"
 * @property {string} topic - Class topic
 * @property {Subject[]} subjects - Available subjects
 * @property {Lesson[]} lessons - Class lessons
 */

/**
 * Build a class payload from raw class data, filling defaults.
 * @param {{ id: string|number, name?: string, topic?: string, subjects?: Subject[], lessons?: Lesson[] }[]} input
 * @returns {Class[]}
 */
export function buildClasses(input) {
  return (input || []).map((cls) => ({
    id: String(cls.id),
    name: cls.name || `Lớp ${cls.id}`,
    topic: cls.topic || '',
    subjects: cls.subjects || [],
    lessons: cls.lessons || [],
  }));
}

/**
 * Build the class list from `data/classes.js` shape (record keyed by class id).
 * @param {Record<string|number, { topic?: string, subjects?: Subject[], lessons?: Lesson[] }>} classes
 * @returns {Class[]}
 */
export function buildClassList(classes) {
  return buildClasses(
    Object.entries(classes || {}).map(([id, cls]) => ({ id, ...cls }))
  );
}

/**
 * Validate a class list. Returns an array of error messages; empty = valid.
 * @param {unknown} input
 * @returns {string[]}
 */
export function validateClasses(input) {
  const errors = [];
  if (!Array.isArray(input)) return ['classes must be an array'];

  const ids = new Set();
  input.forEach((cls, index) => {
    const at = `classes[${index}]`;
    if (!cls || typeof cls !== 'object') return errors.push(`${at} must be an object`);
    if (typeof cls.id !== 'string' || !cls.id) errors.push(`${at}.id is required`);
    else if (ids.has(cls.id)) errors.push(`${at}.id duplicate: ${cls.id}`);
    else ids.add(cls.id);
    if (typeof cls.name !== 'string' || !cls.name) errors.push(`${at}.name is required`);
    if (cls.subjects != null && !Array.isArray(cls.subjects)) {
      errors.push(`${at}.subjects must be an array`);
    }
    if (cls.lessons != null && !Array.isArray(cls.lessons)) {
      errors.push(`${at}.lessons must be an array`);
    }
  });

  return errors;
}

/**
 * Look up a class by id (strict match).
 * @param {Class[]} classes
 * @param {string|number} id
 * @returns {Class | undefined}
 */
export function findClass(classes, id) {
  if (!Array.isArray(classes) || id == null) return undefined;
  const key = String(id);
  return classes.find((cls) => cls.id === key);
}

/** @typedef {Object} ClassJsonPayload
 * @property {number} [version]
 * @property {number} [count]
 * @property {Class[]} classes
 */

/**
 * Build a class list from the `/api/classes.json` payload shape
 * `{ version, count, classes: [...] }`.
 * @param {ClassJsonPayload} input
 * @returns {Class[]}
 */
export function buildClassesFromJson(input) {
  return buildClasses((input && input.classes) || []);
}

/**
 * Validate the `/api/classes.json` payload. Returns an array of error messages; empty = valid.
 * @param {unknown} input
 * @returns {string[]}
 */
export function validateClassesJson(input) {
  if (!input || typeof input !== 'object') return ['root must be an object'];
  if (input.classes != null && !Array.isArray(input.classes)) {
    return ['classes must be an array'];
  }
  return input.classes != null ? validateClasses(input.classes) : [];
}

/**
 * Fetch and build classes from `/api/classes.json`. Returns `{ classes, error }`.
 * @returns {Promise<{ classes: Class[], error: Error | null }>}
 */
export async function loadClasses() {
  try {
    const response = await fetch('/api/classes.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    const errors = validateClassesJson(payload);
    if (errors.length) throw new Error(errors.join('; '));
    return { classes: buildClassesFromJson(payload), error: null };
  } catch (err) {
    return { classes: [], error: err };
  }
}

/**
 * Check whether a class id exists in the class list.
 * @param {Class[]} classes
 * @param {string|number} id
 * @returns {boolean}
 */
export function classExists(classes, id) {
  return findClass(classes, id) !== undefined;
}
