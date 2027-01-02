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
 * Reads the id of the item to place another one after: null, sent as an empty field, for the first
 * place, or undefined when the field is absent.
 * @param {FormData} form
 */
export const optionalAfter = (form) =>
  form.has('after') ? (optionalText(form, 'after') ?? null) : undefined;

/**
 * @param {FormData} form
 * @param {string} name
 */
export function requiredInteger(form, name) {
  const value = Number(requiredText(form, name));
  if (!Number.isSafeInteger(value)) error(400, `Invalid ${name}`);
  return value;
}

export const MAX_HTML_LENGTH = 100_000;
