/* ============================================================
   SHA-256 hashing + PII normalization for Google Enhanced
   Conversions and Meta CAPI. Works in both browser and Node
   (uses globalThis.crypto.subtle, available in Node 20+).
   Never log or transmit raw PII — hash first.
   ============================================================ */

/** Lowercase + trim. For email, Meta/Google want it lowercased. */
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

/**
 * E.164-ish normalization: strip everything non-digit. If it looks like
 * a 10-digit US number, prepend the country code (1) as Meta/Google expect.
 */
export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `1${digits}`;
  return digits;
}

export function normalizeName(name: string): string {
  return name.trim().toLowerCase();
}

/** SHA-256 → lowercase hex. Returns "" for empty input. */
export async function sha256Hex(value: string): Promise<string> {
  if (!value) return "";
  const data = new TextEncoder().encode(value);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function hashEmail(email: string): Promise<string> {
  return sha256Hex(normalizeEmail(email));
}

export async function hashPhone(phone: string): Promise<string> {
  return sha256Hex(normalizePhone(phone));
}
