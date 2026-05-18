const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'API error')
  return data
}

// ── Menu ──────────────────────────────────────────────────────
export const menuApi = {
  getAll:     (category) => request(`/menu${category ? `?category=${category}` : ''}`),
  getById:    (id)       => request(`/menu/${id}`),
  create:     (body)     => request('/menu',      { method: 'POST',  body: JSON.stringify(body) }),
  update:     (id, body) => request(`/menu/${id}`, { method: 'PUT',   body: JSON.stringify(body) }),
  patch:      (id, body) => request(`/menu/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  remove:     (id)       => request(`/menu/${id}`, { method: 'DELETE' }),
}

// ── Orders ────────────────────────────────────────────────────
export const orderApi = {
  getAll:    (params = {}) => request(`/orders?${new URLSearchParams(params)}`),
  getById:   (id)          => request(`/orders/${id}`),
  create:    (body)        => request('/orders',       { method: 'POST',  body: JSON.stringify(body) }),
  update:    (id, body)    => request(`/orders/${id}`, { method: 'PUT',   body: JSON.stringify(body) }),
  patch:     (id, body)    => request(`/orders/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  remove:    (id)          => request(`/orders/${id}`, { method: 'DELETE' }),
}
