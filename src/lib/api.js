// 前端与后端交互的封装。开发时经 Vite 代理访问 8787，生产时同源。
const TOKEN_KEY = 'lumina_admin_token'

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || ''
}
export function setToken(t) {
  localStorage.setItem(TOKEN_KEY, t)
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY)
}

export async function getWorks() {
  const r = await fetch('/api/works')
  if (!r.ok) throw new Error('作品加载失败')
  return r.json()
}

export async function checkAuth() {
  const token = getToken()
  if (!token) return false
  const r = await fetch('/api/me', {
    headers: { Authorization: `Bearer ${token}` },
  })
  const data = await r.json().catch(() => ({ ok: false }))
  return !!data.ok
}

export async function login(password) {
  const r = await fetch('/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password }),
  })
  if (!r.ok) {
    const e = await r.json().catch(() => ({}))
    throw new Error(e.error || '密码错误')
  }
  const { token } = await r.json()
  setToken(token)
  return token
}

export async function uploadWork(formData) {
  const token = getToken()
  const r = await fetch('/api/works', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  })
  if (!r.ok) {
    const e = await r.json().catch(() => ({}))
    if (r.status === 401) clearToken()
    throw new Error(e.error || '上传失败')
  }
  return r.json()
}

export async function deleteWork(id) {
  const token = getToken()
  const r = await fetch(`/api/works/${id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!r.ok) {
    const e = await r.json().catch(() => ({}))
    throw new Error(e.error || '删除失败')
  }
  return true
}

export async function togglePin(id) {
  const token = getToken()
  const r = await fetch(`/api/works/${id}/pin`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!r.ok) {
    const e = await r.json().catch(() => ({}))
    if (r.status === 401) clearToken()
    throw new Error(e.error || '操作失败')
  }
  return r.json()
}
