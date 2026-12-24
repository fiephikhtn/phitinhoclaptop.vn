import messages from '../data/messages.json';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function resolveKey(obj, key) {
  const segments = key.split('.');
  let node = obj;
  for (const seg of segments) {
    if (node == null || typeof node !== 'object') return undefined;
    node = node[seg];
  }
  return node;
}

function makeGetMessage(lang, customGetMessage) {
  return (key) => {
    if (customGetMessage) {
      const msg = customGetMessage(key);
      if (msg !== key && msg != null) return msg;
    }
    const fromJson = resolveKey(messages[lang] || messages.en, key);
    if (fromJson != null) {
      return typeof fromJson === 'function' ? fromJson : String(fromJson);
    }
    return key;
  };
}

export function validateField(value, rules, lang, getMessage) {
  const resolve = makeGetMessage(lang, getMessage);
  for (const rule of rules) {
    if (rule.type === 'required') {
      const trimmed = value == null ? '' : String(value).trim();
      if (!trimmed) return rule.message || resolve('validation.required');
    }
    if (rule.type === 'email') {
      const trimmed = value == null ? '' : String(value).trim();
      if (trimmed && !EMAIL_RE.test(trimmed)) return rule.message || resolve('validation.invalidEmail');
    }
    if (rule.type === 'minLength') {
      const trimmed = value == null ? '' : String(value).trim();
      if (trimmed.length < rule.min) {
        const fn = resolve('validation.tooShort');
        return rule.message || (typeof fn === 'function' ? fn(rule.min) : fn);
      }
    }
    if (rule.type === 'custom' && rule.fn) {
      const msg = rule.fn(value);
      if (msg) return msg;
    }
  }
  return null;
}

export function validateForm(values, fieldRules, lang, getMessage) {
  const errors = {};
  let hasError = false;
  for (const [field, rules] of Object.entries(fieldRules)) {
    const msg = validateField(values[field], rules, lang, getMessage);
    if (msg) {
      errors[field] = msg;
      hasError = true;
    }
  }
  return { errors, valid: !hasError };
}
