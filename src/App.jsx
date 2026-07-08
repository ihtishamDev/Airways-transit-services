// ── Root App — Page Router & State Manager ────────────────────
import { useState, useEffect } from 'react'
import ListPage    from './pages/ListPage'
import FormPage    from './pages/FormPage'
import ChallanView from './pages/ChallanView'
import LoginPage   from './pages/LoginPage'
import LandingPage from './pages/LandingPage'
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import {
  getUser, clearSession,
  getChallans, createChallan, updateChallan, deleteChallan,
} from './api'

// Strip server-side/response-only fields before sending back to the API
const toPayload = (challan) => {
  const { id, created_by, created_by_username, created_at, ...payload } = challan
  return payload
}

export default function App() {
  // ── Auth State ───────────────────────────────────────────────
  const [user, setUser] = useState(() => getUser())
  const [authPage, setAuthPage] = useState("landing")
// landing
// login
// forgot
// reset

  // ── Global State ───────────────────────────────────────────
  const [challans, setChallans] = useState([])
  const [loading, setLoading]   = useState(false)
  const [error,   setError]     = useState('')
  const [page,    setPage]    = useState("list")   // "list" | "form" | "view"
  const [editing, setEditing] = useState(null)      // challan being edited
  const [viewing, setViewing] = useState(null)      // challan being viewed

  // ── Load challans from backend once logged in ────────────────
  useEffect(() => {
    if (!user) return
    refreshChallans()
  }, [user])

  const refreshChallans = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getChallans()
      setChallans(data)
    } catch (err) {
      setError(err.message || 'Failed to load challans')
      if (/credentials|expired|401/i.test(err.message || '')) handleLogout()
    } finally {
      setLoading(false)
    }
  }

  // ── Handlers ───────────────────────────────────────────────

  const handleLogout = () => {
    clearSession()
    setUser(null)
    setChallans([])
    setEditing(null)
    setViewing(null)
    setPage("list")
  }

  /** Submit new or edited challan — persists to MongoDB via API */
  const handleSubmit = async (form) => {
    setError('')
    const payload = toPayload(form)
    const isExisting = challans.some(c => c.airway_id === form.airway_id)
    try {
      const saved = isExisting
        ? await updateChallan(form.airway_id, payload)
        : await createChallan(payload)

      setChallans(prev => {
        const exists = prev.find(c => c.airway_id === saved.airway_id)
        return exists
          ? prev.map(c => c.airway_id === saved.airway_id ? saved : c)
          : [saved, ...prev]
      })
      setViewing(saved)
      setEditing(null)
      setPage("view")
    } catch (err) {
      setError(err.message || 'Failed to save challan')
      alert(err.message || 'Failed to save challan')
    }
  }

  /** Delete a challan by ID */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this challan?")) return
    try {
      await deleteChallan(id)
      setChallans(prev => prev.filter(c => c.airway_id !== id))
      setPage("list")
    } catch (err) {
      alert(err.message || 'Failed to delete challan')
    }
  }

  /** Update status of a challan */
  const handleStatusChange = async (id, status) => {
    const challan = challans.find(c => c.airway_id === id)
    if (!challan) return
    try {
      const saved = await updateChallan(id, toPayload({ ...challan, status }))
      setChallans(prev => prev.map(c => c.airway_id === id ? saved : c))
      if (viewing?.airway_id === id) setViewing(saved)
    } catch (err) {
      alert(err.message || 'Failed to update status')
    }
  }

  // Always use live data when viewing (in case status was updated)
  const liveViewing = viewing
    ? challans.find(c => c.airway_id === viewing.airway_id) || viewing
    : null

  // ── Auth Gate ────────────────────────────────────────────────
 if (!user) {

  if (authPage === "landing") {
    return (
      <LandingPage
        onLogin={() => setAuthPage("login")}
      />
    )
  }

  if (authPage === "login") {
    return (
      <LoginPage
        onLogin={setUser}
        onBack={() => setAuthPage("landing")}
        onForgotPassword={() => setAuthPage("forgot")}
      />
    )
  }

  if (authPage === "forgot") {
    return (
      <ForgotPasswordPage
        onBack={() => setAuthPage("login")}
        onOTPsent={() => setAuthPage("reset")}
      />
    )
  }

  if (authPage === "reset") {
    return (
      <ResetPasswordPage
        onBack={() => setAuthPage("login")}
        onSuccess={() => setAuthPage("login")}
      />
    )
  }
}

  // ── Page Routing ───────────────────────────────────────────
  return (
    <>
      {page === "list" && (
        <ListPage
          challans={challans}
          loading={loading}
          error={error}
          user={user}
          onLogout={handleLogout}
          onNew={() => { setEditing(null); setPage("form") }}
          onView={(c) => { setViewing(c); setPage("view") }}
          onEdit={(c) => { setEditing(c); setPage("form") }}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      )}

      {page === "form" && (
        <FormPage
          initial={editing}
          onSubmit={handleSubmit}
          onCancel={() => { setEditing(null); setPage("list") }}
        />
      )}

      {page === "view" && liveViewing && (
        <ChallanView
          challan={liveViewing}
          onBack={() => setPage("list")}
          onEdit={(c) => { setEditing(c); setPage("form") }}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      )}
    </>
  )
}
