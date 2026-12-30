import { error } from '@sveltejs/kit';

/**
 * Reads a trimmed text field, or undefined when it is absent or empty.
 * @param {FormData} form
 * @param {string} name
 * @param {number} [maxLength]
 */
export function optionalText(form, name, maxLength = 255) {
  const value = form.get(name);
  if (value === null) return undefined;
  if (typeof value !== 'string') error(400, `Invalid ${name}`);
  if (value.length > maxLength) error(400, `${name} is too long`);
  return value.trim() || undefined;
}

/**
 * @param {FormData} form
 * @param {string} name
 * @param {number} [maxLength]
 */
export function requiredText(form, name, maxLength) {
  return optionalText(form, name, maxLength) ?? error(400, `Missing ${name}`);
}

/**
 * Reads the position of a list or card.
 * @param {FormData} form
 */
export function optionalPosition(form) {
  const value = optionalText(form, 'pos');
  if (value === undefined) return undefined;
  const pos = Number(value);
  if (!Number.isFinite(pos)) error(400, 'Invalid pos');
  return pos;
}

export const MAX_HTML_LENGTH = 100_000;
