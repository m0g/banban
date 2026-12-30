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

const LONG_PRESS_MS = 100;

/**
 * Attachment calling back after a touch is held. The touch is then replayed so that the drag
 * and drop zone, which the callback is expected to enable, picks it up.
 * @param {() => void} callback
 * @returns {import('svelte/attachments').Attachment<HTMLElement>}
 */
export const longpress = (callback) => (element) => {
  /** @type {number | undefined} */
  let timeout;

  function cancel() {
    window.clearTimeout(timeout);
    window.removeEventListener('touchmove', cancel);
  }

  /** @param {TouchEvent} e */
  function onTouchStart(e) {
    e.stopPropagation();
    if (!e.isTrusted) return; // the replayed touch

    window.addEventListener('touchmove', cancel);
    timeout = window.setTimeout(() => {
      window.removeEventListener('touchmove', cancel);
      callback();
      window.setTimeout(() => element.dispatchEvent(e), 0);
    }, LONG_PRESS_MS);
  }

  element.addEventListener('touchstart', onTouchStart);
  element.addEventListener('touchend', cancel);

  return () => {
    cancel();
    element.removeEventListener('touchstart', onTouchStart);
    element.removeEventListener('touchend', cancel);
  };
};

const POSITION_STEP = 32;

/**
 * Position for the item at `index`, between its neighbours.
 * @param {{ pos: number }[]} items
 * @param {number} index
 */
export function positionAt(items, index) {
  const previous = items[index - 1]?.pos;
  const next = items[index + 1]?.pos;

  if (previous === undefined && next === undefined) return POSITION_STEP;
  if (previous === undefined) return next / 2;
  if (next === undefined) return previous + POSITION_STEP;
  return (previous + next) / 2;
}

/** Position for an item appended to the list. @param {{ pos: number }[]} items */
export const nextPosition = (items) => (items.at(-1)?.pos ?? 0) + POSITION_STEP;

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
