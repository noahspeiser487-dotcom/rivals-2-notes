const P = 'roa2_'
export function getData(k, d = null) { try { const r = localStorage.getItem(P + k); return r !== null ? JSON.parse(r) : d } catch { return d } }
export function setData(k, v) { localStorage.setItem(P + k, JSON.stringify(v)) }
export function removeData(k) { localStorage.removeItem(P + k) }
export function getAllNotes() { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k?.startsWith(P)) try { o[k.slice(P.length)] = JSON.parse(localStorage.getItem(k)) } catch {} } return o }
export function setAllNotes(obj) { for (const [k, v] of Object.entries(obj)) localStorage.setItem(P + k, JSON.stringify(v)) }
export function exportAllData() { const d = getAllNotes(); const b = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'roa2-backup-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); URL.revokeObjectURL(a.href) }
export async function importAllData(f) { const t = await f.text(); const d = JSON.parse(t); if (typeof d !== 'object' || d === null) throw new Error('Invalid'); setAllNotes(d); return { ok: true, count: Object.keys(d).length } }
export function clearAllData() { const ks = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k?.startsWith(P)) ks.push(k) }; ks.forEach(k => localStorage.removeItem(k)) }

// Compatibility shims for components that still reference old API
export const TOKEN_KEY = 'roa2_token'
export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (t) => localStorage.setItem(TOKEN_KEY, t)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)
export function authFetch(url, options = {}) {
  // All API calls return empty/success since we have no server
  return Promise.resolve(new Response(JSON.stringify({}), { status: 200 }))
}
export function clearNotesCache() {}
