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
