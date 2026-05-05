// ── Root App — Page Router & State Manager ────────────────────
import { useState, useEffect } from 'react'
import ListPage    from './pages/ListPage'
import FormPage    from './pages/FormPage'
import ChallanView from './pages/ChallanView'

const STORAGE_KEY = "ats_challans_v3"

export default function App() {
  // ── Global State ───────────────────────────────────────────
  const [challans, setChallans] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [] }
    catch { return [] }
  })
  const [page,    setPage]    = useState("list")   // "list" | "form" | "view"
  const [editing, setEditing] = useState(null)      // challan being edited
  const [viewing, setViewing] = useState(null)      // challan being viewed

  // ── Persist to localStorage ────────────────────────────────
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(challans))
  }, [challans])

  // ── Handlers ───────────────────────────────────────────────

  /** Submit new or edited challan */
  const handleSubmit = (form) => {
    setChallans(prev => {
      const exists = prev.find(c => c.airway_id === form.airway_id)
      return exists
        ? prev.map(c => c.airway_id === form.airway_id ? form : c)
        : [form, ...prev]
    })
    setViewing(form)
    setEditing(null)
    setPage("view")
  }

  /** Delete a challan by ID */
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this challan?")) {
      setChallans(prev => prev.filter(c => c.airway_id !== id))
      setPage("list")
    }
  }

  /** Update status of a challan */
  const handleStatusChange = (id, status) => {
    setChallans(prev => prev.map(c => c.airway_id === id ? { ...c, status } : c))
    if (viewing?.airway_id === id) setViewing(v => ({ ...v, status }))
  }

  // Always use live data when viewing (in case status was updated)
  const liveViewing = viewing
    ? challans.find(c => c.airway_id === viewing.airway_id) || viewing
    : null

  // ── Page Routing ───────────────────────────────────────────
  return (
    <>
      {page === "list" && (
        <ListPage
          challans={challans}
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