export function makeDemoReference(applicationId, action) {
  const input = `${applicationId}:${action}`
  let hash = 2166136261
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return `EGC-DEMO-${Math.abs(hash >>> 0).toString(16).toUpperCase().padStart(8, '0')}`
}
