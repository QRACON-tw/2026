// Shared by the page and the build script: how a printed code and a holder's name become the hashes kept in registry.json.
// The registry never contains a name or a code, so publishing it does not publish who received what.

const PREFIX = 'qracon-verify:v1:'

export const KINDS = {
  certificate: '參與證明',
  adventure: '冒險紀錄',
  reflection: '學習心得',
  staffcert: '工作人員證明',
}

/** The code as printed: letters and digits only, upper case (people type spaces and dashes, or paste a URL's ?c=). */
export function normalizeCode(input) {
  return String(input ?? '').normalize('NFKC').replace(/[^0-9A-Za-z]/g, '').toUpperCase()
}

/** The holder's real name: documents print 「姓名・暱稱」, only the part before the dot is checked. */
export function normalizeName(input) {
  const real = String(input ?? '').normalize('NFKC').split(/[・·‧•]/)[0]
  return real.replace(/\s+/g, '').toLowerCase()
}

async function sha256Hex(text) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export const lookupKey = (code) => sha256Hex(`${PREFIX}code:${normalizeCode(code)}`)
export const holderKey = (code, kind, name) =>
  sha256Hex(`${PREFIX}holder:${normalizeCode(code)}:${kind}:${normalizeName(name)}`)

/**
 * Looks a printed code up in the registry. Without a name the result is 'valid' (the number was issued); with a name it is
 * 'match' when that name belongs to one of the issued documents with this number, otherwise 'mismatch'.
 */
export async function verify(registry, code, name = '') {
  if (normalizeCode(code).length !== 6) return { status: 'invalid-format' }
  const found = registry.entries[await lookupKey(code)]
  if (!found) return { status: 'not-found' }
  if (!normalizeName(name)) return { status: 'valid', entries: found }
  for (const entry of found) {
    if ((await holderKey(code, entry.k, name)) === entry.h) return { status: 'match', entries: [entry] }
  }
  return { status: 'mismatch', entries: found }
}
