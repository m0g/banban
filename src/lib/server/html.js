import sanitizeHtml from 'sanitize-html';

/**
 * Cleans user-provided rich text down to what the TipTap editor can produce.
 * Applied when reading, so that nothing in the database is ever trusted.
 * @param {string | null | undefined} html
 */
export function sanitize(html) {
  return sanitizeHtml(html ?? '', {
    allowedTags: [
      ...['p', 'br', 'hr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      ...['b', 'strong', 'i', 'em', 'u', 's', 'code', 'pre', 'blockquote', 'ul', 'ol', 'li', 'a']
    ],
    allowedAttributes: { a: ['href', 'target', 'rel'] },
    allowedSchemes: ['http', 'https', 'mailto'],
    transformTags: {
      a: sanitizeHtml.simpleTransform('a', {
        target: '_blank',
        rel: 'noopener noreferrer nofollow'
      })
    }
  });
}

/** @param {string} text */
export const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (character) => `&#${character.charCodeAt(0)};`);
