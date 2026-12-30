import { hash, verify } from '@node-rs/argon2';

export const MIN_PASSWORD_LENGTH = 8;
export const MAX_PASSWORD_LENGTH = 255;

// OWASP-recommended Argon2id parameters
const options = { memoryCost: 19456, timeCost: 2, parallelism: 1 };

export const hashPassword = (/** @type {string} */ password) => hash(password, options);

const dummyHash = hashPassword('no account has this password');

/**
 * Takes the same time whether or not the account exists, so that response times
 * do not reveal which emails are registered.
 * @param {string | undefined} storedHash
 * @param {string} password
 */
export async function verifyPassword(storedHash, password) {
  const valid = await verify(storedHash ?? (await dummyHash), password);
  return storedHash !== undefined && valid;
}
