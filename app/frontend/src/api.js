const TOKEN_KEY = 'templatehub-token'
export const getToken = () => localStorage.getItem(TOKEN_KEY) || ''
export const setToken = t => t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY)
export async function api(path, options = {}) {
  const res = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json',
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
      ...(options.headers || {}) }
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.detail || `请求失败 ${res.status}`)
  return data
}
export async function downloadTemplate(slug) {
  const res = await fetch(`/api/templates/${slug}/download`, {
    headers: getToken() ? { Authorization: `Bearer ${getToken()}` } : {}
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data.detail || '下载失败')
  }
  const blob = await res.blob()
  const name = (res.headers.get('content-disposition') || '').match(/filename="?([^";]+)/)?.[1]
    || `${slug}-template`
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob); a.download = name; a.click()
  URL.revokeObjectURL(a.href)
}
