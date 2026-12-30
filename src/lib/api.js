import { applyAction } from '$app/forms';
import { refreshAll } from '$app/navigation';

/**
 * Calls one of our endpoints and tells whether it succeeded.
 * @param {'POST' | 'PUT' | 'DELETE'} method
 * @param {string} url
 * @param {Record<string, string | number>} [fields]
 */
export async function send(method, url, fields = {}) {
  const body = new FormData();
  for (const [name, value] of Object.entries(fields)) body.append(name, String(value));

  try {
    // DELETE requests carry no fields, but do need a content type for the CSRF check
    const response = await fetch(url, { method, body });
    return response.ok;
  } catch {
    return false;
  }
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
        await refreshAll();
        onSuccess();
      } else {
        await applyAction(result);
      }
    };
}
