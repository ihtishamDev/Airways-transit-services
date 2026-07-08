// ── API Client ────────────────────────────────────────────────
// Talks to the ats-backend FastAPI service and persists data in MongoDB.

export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

const TOKEN_KEY = 'ats_token'
const USER_KEY  = 'ats_user'

export const getToken  = () => localStorage.getItem(TOKEN_KEY)
export const getUser   = () => {
  try { return JSON.parse(localStorage.getItem(USER_KEY)) } catch { return null }
}

export const setSession = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}

/** Core request helper — adds auth header & throws on non-2xx */
async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (auth) {
    const token = getToken()
    if (token) headers['Authorization'] = `Bearer ${token}`
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  if (!res.ok) {
    let detail = res.statusText
    try {
      const data = await res.json()
      detail = data.detail || detail
    } catch { /* ignore non-JSON error bodies */ }
    throw new Error(detail)
  }

  if (res.status === 204) return null
  return res.json()
}

// ── Auth ─────────────────────────────────────────────────────
export const register = (username, password, full_name) =>
  request('/auth/register', { method: 'POST', auth: false, body: { username, password, full_name } })

export const login = (username, password) =>
  request('/auth/login', { method: 'POST', auth: false, body: { username, password } })

export const getMe = () => request('/auth/me')

// export const forgotPassword = (username, full_name, new_password) =>
//   request('/auth/forgot-password', { method: 'POST', auth: false, body: { username, full_name, new_password } })
// ── Forgot Password ─────────────────────────────────────

export const forgotPassword = (email) =>
  request('/auth/forgot-password', {
    method: 'POST',
    auth: false,
    body: { email }
  })


// ── Verify OTP ──────────────────────────────────────────

export const verifyOTP = (email, otp) =>
  request('/auth/verify-otp', {
    method: 'POST',
    auth: false,
    body: {
      email,
      otp
    }
  })


// ── Reset Password ──────────────────────────────────────

export const resetPassword = (email, new_password) =>
  request('/auth/reset-password', {
    method: 'POST',
    auth: false,
    body: {
      email,
      new_password
    }
  })
// ── Challans ─────────────────────────────────────────────────
export const getChallans = () => request('/challans/')

export const getChallan = (airwayId) => request(`/challans/${airwayId}`)

export const createChallan = (data) =>
  request('/challans/', { method: 'POST', body: data })

export const updateChallan = (airwayId, data) =>
  request(`/challans/${airwayId}`, { method: 'PUT', body: data })

export const deleteChallan = (airwayId) =>
  request(`/challans/${airwayId}`, { method: 'DELETE' })
