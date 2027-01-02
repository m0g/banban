import { goto } from '$app/navigation';
import { navigating, page } from '$app/state';
import { refresh } from './api.js';

const GROUPING_MS = 100;
const MAX_RETRY_MS = 30_000;

/** Ids of the users who are looking at the current board. */
export const live = $state({ /** @type {string[]} */ online: [] });

/**
 * Keeps the page up to date with the changes that others make to the board.
 * @param {string} boardId
 * @returns {() => void} disconnects
 */
export function connect(boardId) {
  /** @type {EventSource} */
  let source;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let refreshTimer;
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let retryTimer;
  let retryMs = 1000;

  function scheduleRefresh() {
    refreshTimer ??= setTimeout(async () => {
      refreshTimer = undefined;
      // SvelteKit would drop the refresh, while the next page may have loaded before the change
      await navigating.complete?.catch(() => {});
      await refresh();
    }, GROUPING_MS);
  }

  function open() {
    source = new EventSource(`/boards/${boardId}/events`);

    source.addEventListener('open', () => {
      retryMs = 1000;
      scheduleRefresh(); // for what changed before connecting
    });
    source.addEventListener('presence', (e) => (live.online = JSON.parse(e.data)));
    source.addEventListener('change', (e) => {
      const { deletedCardId } = JSON.parse(e.data);
      if (deletedCardId && deletedCardId === page.data.card?.id) goto(`/boards/${boardId}`);
      else scheduleRefresh();
    });
    source.addEventListener('error', () => {
      live.online = [];
      // Browsers reconnect by themselves, except after an HTTP error, such as during a deployment
      if (source.readyState !== EventSource.CLOSED) return;
      retryTimer = setTimeout(open, retryMs);
      retryMs = Math.min(retryMs * 2, MAX_RETRY_MS);
    });
  }

  open();

  return () => {
    source.close();
    clearTimeout(refreshTimer);
    clearTimeout(retryTimer);
    live.online = [];
  };
}
