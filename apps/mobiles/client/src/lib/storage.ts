const key = 'pelleto.client.v1';
let memory: string | null = null;
let volatile = false;

// Some privacy modes expose Storage but throw on access.
export function readDemo<T>(defaults: T): T {
  try {
    const raw = volatile
      ? memory
      : (globalThis.localStorage?.getItem(key) ?? memory);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {
    /* Invalid or unavailable storage starts a fresh demo. */
  }
  return defaults;
}
export function writeDemo(value: unknown) {
  memory = value === null ? null : JSON.stringify(value);
  try {
    if (memory === null) globalThis.localStorage?.removeItem(key);
    else globalThis.localStorage?.setItem(key, memory);
  } catch {
    volatile = true;
  }
}
