import { applyAction } from '$app/forms';
import { refreshAll } from '$app/navigation';

/** @type {Promise<void> | undefined} */
let current;
/** @type {Promise<void> | undefined} */
let next;

/**
 * Loads the data of the page again. Resolves once everything saved before the call is displayed:
 * SvelteKit drops a refresh when another one starts, so they run one after the other.
 * @returns {Promise<void>}
 */
export function refresh() {
  if (!current) {
    current = refreshAll().finally(() => (current = undefined));
    return current;
  }

  next ??= current
    .catch(() => {})
    .then(() => {
      next = undefined;
      return refresh();
    });
  return next;
}

/**
 * Calls one of our endpoints and returns the status of the response, or 0 without a response.
 * @param {'POST' | 'PUT' | 'DELETE'} method
 * @param {string} url
 * @param {Record<string, string | number>} [fields]
 */
export async function sendForStatus(method, url, fields = {}) {
  const body = new FormData();
  for (const [name, value] of Object.entries(fields)) body.append(name, String(value));

  try {
    // DELETE requests carry no fields, but do need a content type for the CSRF check
    return (await fetch(url, { method, body })).status;
  } catch {
    return 0;
  }
}

/**
 * Calls one of our endpoints and tells whether it succeeded.
 * @param {Parameters<typeof sendForStatus>} args
 */
export async function send(...args) {
  const status = await sendForStatus(...args);
  return status >= 200 && status < 300;
}

/**
 * `use:enhance` handler for forms that create something on the page they are displayed on:
 * refreshes the page in place instead of following the redirect of the action.
 * @param {() => void} onSuccess
 * @returns {import('$app/forms').SubmitFunction}
 */
export function stayOnPage(onSuccess) {
  return ({ formElement }) =>
    async ({ result }) => {
      if (result.type === 'redirect' || result.type === 'success') {
        formElement.reset();
        await refresh();
        onSuccess();
      } else {
        await applyAction(result);
      }
    };
}
