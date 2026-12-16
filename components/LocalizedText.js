'use client';

import { useLanguage } from '../lang/LanguageProvider';

export function resolveText(dict, key) {
  if (!dict || !key) return key;
  return key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), dict);
}

export function formatText(template, values = {}) {
  if (typeof template !== 'string') return template ?? '';
  return template.replace(/\{(\w+)\}/g, (match, name) => (values[name] !== undefined ? values[name] : match));
}

export function LangText({ textKey, values, as: Tag = 'span', children, ...props }) {
  const { t } = useLanguage();
  const text = formatText(resolveText(t, textKey), values);
  if (!Tag) return text;
  return (
    <Tag {...props}>
      {text}
      {children}
    </Tag>
  );
}

export function LangValue({ value, as: Tag = 'span', children, ...props }) {
  const { lang } = useLanguage();
  const text = value && typeof value === 'object' ? (value[lang] ?? value.vi ?? value.en ?? '') : (value ?? '');
  if (!Tag) return text;
  return (
    <Tag {...props}>
      {text}
      {children}
    </Tag>
  );
}

export default LangText;
