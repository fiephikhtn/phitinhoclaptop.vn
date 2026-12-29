// Timetable API model
//
// Defines the shape returned by `/api/timetable.json` (and embedded in
// `/api/data.json`). Static-export friendly: this is a pure schema/helper,
// no server runtime required.

export const TIMETABLE_VERSION = 1;

/** @typedef {Object} LocalizedText
 * @property {string} en - English text
 * @property {string} vi - Vietnamese text
 */

/** @typedef {Object} TimetablePeriod
 * @property {string} day - Day key, one of Mon|Tue|Wed|Thu|Fri|Sat|Sun
 * @property {'morning'|'afternoon'} session - Session bucket
 * @property {string} time - Display range, e.g. "07:00 - 07:35"
 * @property {LocalizedText} subject - Subject name in both languages
 * @property {number} class - Grade/class id (1–7)
 */

/** @typedef {Object} Timetable
 * @property {number} [version] - Schema version (optional)
 * @property {LocalizedText} title - Page title
 * @property {LocalizedText} morningLabel - Morning section label
 * @property {LocalizedText} afternoonLabel - Afternoon section label
 * @property {Record<'en'|'vi', Record<string,string>>} days - Day label maps per language
 * @property {TimetablePeriod[]} periods - Ordered list of periods
 */

/**
 * Build the timetable API payload from raw data.
 * @param {Timetable} timetable
 * @returns {Timetable}
 */
export function buildTimetable(timetable) {
  return {
    version: TIMETABLE_VERSION,
    ...timetable,
  };
}

/**
 * Validate a timetable object against the expected shape.
 * Returns an array of error messages; empty array means valid.
 * @param {unknown} input
 * @returns {string[]}
 */
export function validateTimetable(input) {
  const errors = [];
  if (!input || typeof input !== 'object') return ['root must be an object'];

  if (!input.title || typeof input.title.en !== 'string' || typeof input.title.vi !== 'string') {
    errors.push('title must be { en, vi }');
  }
  if (!input.morningLabel || typeof input.morningLabel.en !== 'string') {
    errors.push('morningLabel must have en');
  }
  if (!input.afternoonLabel || typeof input.afternoonLabel.vi !== 'string') {
    errors.push('afternoonLabel must have vi');
  }
  if (!input.days || typeof input.days !== 'object') {
    errors.push('days must be an object');
  }
  if (!Array.isArray(input.periods)) {
    errors.push('periods must be an array');
    return errors;
  }

  const days = new Set(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']);
  input.periods.forEach((p, i) => {
    const at = `periods[${i}]`;
    if (!p || typeof p !== 'object') return errors.push(`${at} must be an object`);
    if (!days.has(p.day)) errors.push(`${at}.day invalid: ${p.day}`);
    if (p.session !== 'morning' && p.session !== 'afternoon') {
      errors.push(`${at}.session invalid: ${p.session}`);
    }
    if (typeof p.time !== 'string') errors.push(`${at}.time must be a string`);
    if (!p.subject || typeof p.subject.en !== 'string' || typeof p.subject.vi !== 'string') {
      errors.push(`${at}.subject must be { en, vi }`);
    }
    if (!Number.isInteger(p.class)) errors.push(`${at}.class must be an integer`);
  });

  return errors;
}