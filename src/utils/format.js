export function formatCount(count = 0) {
  if (count >= 100000000) return `${(count / 100000000).toFixed(1)}亿`
  if (count >= 10000) return `${Math.round(count / 10000)}万`
  return String(count)
}

export function formatDuration(seconds = 0) {
  const safeSeconds = Number.isFinite(seconds) ? seconds : 0
  const minute = Math.floor(safeSeconds / 60)
  const second = Math.floor(safeSeconds % 60)
  return `${minute}:${String(second).padStart(2, '0')}`
}