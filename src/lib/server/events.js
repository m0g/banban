import { building, dev } from '$app/env';

// Tells the open pages that a board changed, through Server-Sent Events. Events carry no board data:
// pages load it again, which checks access. Kept in memory, as SQLite allows a single instance.

const HEARTBEAT_MS = 25_000;
const encoder = new TextEncoder();

/** @typedef {{ userId: string, controller: ReadableStreamDefaultController<Uint8Array> }} Connection */

/** @type {Map<string, Set<Connection>>} */
const boards = new Map();

/** @param {string} boardId @param {string} event @param {unknown} data */
function broadcast(boardId, event, data) {
  const message = encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
  for (const { controller } of boards.get(boardId) ?? []) controller.enqueue(message);
}

/** Sends who is on the board. Someone with several tabs only counts once. @param {string} boardId */
function broadcastPresence(boardId) {
  const connections = [...(boards.get(boardId) ?? [])];
  broadcast(boardId, 'presence', [...new Set(connections.map(({ userId }) => userId))]);
}

/**
 * Must be called after each change to a board or to what it contains.
 * @param {string | null | undefined} boardId
 * @param {{ deletedCardId?: string }} [details]
 */
export function publish(boardId, details = {}) {
  if (boardId) broadcast(boardId, 'change', details);
}

/**
 * Streams the events of a board. The caller must have checked that the user is a member of it.
 * @param {string} boardId
 * @param {string} userId
 */
export function subscribe(boardId, userId) {
  /** @type {Connection} */
  let connection;
  /** @type {NodeJS.Timeout} */
  let heartbeat;

  /** @type {ReadableStream<Uint8Array>} */
  const stream = new ReadableStream({
    start(controller) {
      connection = { userId, controller };
      const connections = boards.get(boardId) ?? new Set();
      boards.set(boardId, connections.add(connection));

      // Keeps proxies from closing the connection, and reveals the ones that are gone
      heartbeat = setInterval(() => controller.enqueue(encoder.encode(':\n\n')), HEARTBEAT_MS);
      heartbeat.unref();
      broadcastPresence(boardId);
    },
    cancel() {
      clearInterval(heartbeat);
      const connections = boards.get(boardId);
      if (!connections?.delete(connection)) return;
      if (connections.size === 0) boards.delete(boardId);
      else broadcastPresence(boardId);
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no'
    }
  });
}

// The server waits for open connections before it stops. Browsers reconnect to the next one.
function closeAll() {
  const connections = [...boards.values()].flatMap((board) => [...board]);
  boards.clear();
  for (const { controller } of connections) controller.close();
}

// Not in development, where listening to these signals would prevent Vite from stopping
if (!dev && !building) {
  process.once('SIGTERM', closeAll);
  process.once('SIGINT', closeAll);
}
