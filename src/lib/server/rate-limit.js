/**
 * In-memory fixed-window limiter. Enough for BanBan, which runs as a single process
 * because of SQLite.
 * @param {{ limit: number, windowMs: number }} options
 */
export function createRateLimiter({ limit, windowMs }) {
  /** @type {Map<string, { count: number, resetAt: number }>} */
  const hits = new Map();

  return {
    /**
     * Records an attempt and tells whether it is allowed.
     * @param {string} key
     */
    consume(key) {
      const now = Date.now();

      if (hits.size > 10_000) {
        for (const [k, { resetAt }] of hits) if (resetAt <= now) hits.delete(k);
      }

      const entry = hits.get(key);
      if (!entry || entry.resetAt <= now) {
        hits.set(key, { count: 1, resetAt: now + windowMs });
        return true;
      }

      entry.count++;
      return entry.count <= limit;
    },
    /** @param {string} key */
    reset(key) {
      hits.delete(key);
    }
  };
}
