
export function asRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>
  }
  return {}
}

export function pick(raw: Record<string, unknown>, ...keys: string[]) {
  for (const key of keys) {
    if (raw[key] !== undefined && raw[key] !== null) return raw[key]
  }
  return undefined
}

export function asString(value: unknown) {
  if (value == null) return ""
  return String(value)
}

export function asNumber(value: unknown) {
  const n = Number(value)
  return Number.isFinite(n) ? n : 0
}

export function asBool(value: unknown) {
  return value === true || value === "true" || value === "1" || value === 1
}

export function asTagNames(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value
    .map((tag) => (typeof tag === "string" ? tag : asString(asRecord(tag).name)))
    .filter(Boolean)
}
