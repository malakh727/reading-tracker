export function generateId(): string {
  return crypto.randomUUID();
}

export function now(): string {
  return new Date().toISOString();
}

export function readingHref(id: string): string {
  return `/readings/view?id=${encodeURIComponent(id)}`;
}
