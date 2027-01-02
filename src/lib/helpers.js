/**
 * Attachment calling back on clicks outside of the element.
 * @param {() => void} callback
 * @returns {import('svelte/attachments').Attachment<HTMLElement>}
 */
export const clickOutside = (callback) => (element) => {
  /** @param {MouseEvent} event */
  function onClick(event) {
    if (!event.composedPath().includes(element)) callback();
  }

  document.body.addEventListener('click', onClick);
  return () => document.body.removeEventListener('click', onClick);
};

/** On touch screens, dragging only starts after a long press, to allow scrolling. */
export const TOUCH_DRAG_DELAY_MS = 200;

/**
 * Attachment calling back when Escape is pressed inside of the element, which then does not close
 * the dialog around it.
 * @param {() => void} callback
 * @returns {import('svelte/attachments').Attachment<HTMLElement>}
 */
export const escapeKey = (callback) => (element) => {
  /** @param {KeyboardEvent} e */
  function onKeydown(e) {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    e.stopPropagation();
    callback();
  }

  element.addEventListener('keydown', onKeydown);
  return () => element.removeEventListener('keydown', onKeydown);
};

const HUES = [15, 40, 155, 185, 220, 250, 275, 305, 345];

/** A color that is always the same for a given id. @param {string} id */
export function hueOf(id) {
  let hash = 0;
  for (const character of id) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  return HUES[hash % HUES.length];
}

/** @param {number} count @param {string} noun */
export const pluralize = (count, noun) => `${count} ${noun}${count === 1 ? '' : 's'}`;
