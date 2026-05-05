import { useState } from 'react'
import Navbar from '../components/Navbar'
import { Card, Badge, ActionBtn, Icons } from '../components/UI'
import { STATUSES, STATUS_STYLE } from '../constants'

export default function ListPage({ challans, onNew, onView, onEdit, onDelete, onStatusChange }) {
  const [search, setSearch] = useState("")
  const [filterStatus, setFilterStatus] = useState("All")

  const filtered = challans.filter(c => {
    const q = search.toLowerCase()
    const matchSearch =
      c.airway_id.includes(q) ||
      (c.shipper_name    || "").toLowerCase().includes(q) ||
      (c.consignee_name  || "").toLowerCase().includes(q) ||
      (c.overseas_agents || "").toLowerCase().includes(q)
    return matchSearch && (filterStatus === "All" || c.status === filterStatus)
  })

  const stats = [
    { label: "Total Challans", value: challans.length, icon: "📦",
      style: { background: 'linear-gradient(135deg, #060d1f, #0d1b3e)', border: '1px solid #1e3a8a' }, textColor: "text-white", subColor: "text-blue-300" },
    { label: "Pending", value: challans.filter(c => c.status === "Pending").length, icon: "⏳",
      style: { background: 'linear-gradient(135deg, #fff7ed, #ffedd5)', border: '1px solid #fed7aa' }, textColor: "text-orange-700", subColor: "text-orange-500" },
    { label: "In Transit", value: challans.filter(c => c.status === "In Transit").length, icon: "🚚",
      style: { background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', border: '1px solid #93c5fd' }, textColor: "text-blue-700", subColor: "text-blue-500" },
    { label: "Delivered", value: challans.filter(c => c.status === "Delivered").length, icon: "✅",
      style: { background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', border: '1px solid #86efac' }, textColor: "text-emerald-700", subColor: "text-emerald-500" },
  ]

  return (
    <div className="min-h-screen" style={{ background: '#eef2f7' }}>
      <Navbar onNew={onNew} title="Dashboard" />

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => (
            <div key={s.label} className="rounded-2xl p-5 anim-fade-up shadow-sm"
              style={{ ...s.style, animationDelay: `${i * 70}ms` }}>
              <div className="flex items-start justify-between">
                <div>
                  <div className={`text-3xl font-black leading-none ${s.textColor}`}>{s.value}</div>
                  <div className={`text-xs font-bold mt-2 uppercase tracking-wider ${s.subColor}`}>{s.label}</div>
                </div>
                <span className="text-2xl">{s.icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Search & Filter */}
        <Card className="p-4 mb-5 anim-fade-up" style={{ animationDelay: "280ms" }}>
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative flex-1 min-w-56">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"><Icons.Search /></span>
              <input
                className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 border-2 border-slate-200 rounded-xl
                           text-slate-700 placeholder-slate-400 hover:border-blue-300 transition-all"
                placeholder="Search Airway ID, Shipper, Consignee, Agent..."
                value={search} onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {["All", ...STATUSES].map(s => (
                <button key={s} onClick={() => setFilterStatus(s)}
                  className="px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all"
                  style={filterStatus === s
                    ? { background: 'linear-gradient(135deg,#f97316,#ea580c)', borderColor: '#ea580c', color: 'white', boxShadow: '0 3px 10px rgba(249,115,22,0.35)' }
                    : { background: 'white', borderColor: '#e2e8f0', color: '#64748b' }
                  }>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Table */}
        <Card className="overflow-hidden anim-fade-up" style={{ animationDelay: "350ms" }}>
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-slate-400">
              <div className="text-6xl mb-4">📭</div>
              <div className="font-bold text-slate-600 text-lg">No challans found</div>
              <div className="text-sm mt-2">Click <span className="text-orange-500 font-semibold">"New Form"</span> to create your first challan</div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: 'linear-gradient(135deg, #0d1b3e, #1a2f5a)' }}>
                    {["Airway ID","Shipper","Consignee","Agent","Origin","Weight","Amount","Date","Status","Actions"].map(h => (
                      <th key={h} className="text-left px-5 py-3.5 text-xs font-bold text-blue-300 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtered.map(c => (
                    <tr key={c.airway_id} className="tr-hover transition-colors" onClick={() => onView(c)}>
                      <td className="px-5 py-4 font-mono-custom font-bold text-orange-600 text-xs whitespace-nowrap">{c.airway_id}</td>
                      <td className="px-5 py-4 font-semibold text-slate-800 whitespace-nowrap">{c.shipper_name || <span className="text-slate-300">—</span>}</td>
                      <td className="px-5 py-4 text-slate-600 whitespace-nowrap">{c.consignee_name || <span className="text-slate-300">—</span>}</td>
                      <td className="px-5 py-4">
                        <span className="px-2.5 py-1 text-white rounded-lg text-xs font-bold"
                          style={{ background: 'linear-gradient(135deg,#0d1b3e,#1d4ed8)' }}>
                          {c.overseas_agents}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-500 text-xs">{c.origin}</td>
                      <td className="px-5 py-4 text-slate-600 text-xs">{c.goods_weight ? `${c.goods_weight} kg` : <span className="text-slate-300">—</span>}</td>
                      <td className="px-5 py-4 font-bold text-emerald-600 whitespace-nowrap">
                        {c.total_amount ? `PKR ${Number(c.total_amount).toLocaleString()}` : <span className="text-slate-300 font-normal">—</span>}
                      </td>
                      <td className="px-5 py-4 text-slate-400 text-xs whitespace-nowrap">{c.booking_datetime}</td>
                      <td className="px-5 py-4" onClick={e => e.stopPropagation()}>
                        <select value={c.status} onChange={e => onStatusChange(c.airway_id, e.target.value)}
                          className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg border-2 cursor-pointer bg-transparent
                            ${STATUS_STYLE[c.status]?.bg} ${STATUS_STYLE[c.status]?.text} ${STATUS_STYLE[c.status]?.border}`}>
                          {STATUSES.map(s => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-5 py-4" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center gap-1">
                          <ActionBtn title="View" colorClass="hover:text-orange-600 hover:bg-orange-50" onClick={() => onView(c)}><Icons.Eye /></ActionBtn>
                          <ActionBtn title="Edit" colorClass="hover:text-blue-600 hover:bg-blue-50" onClick={() => onEdit(c)}><Icons.Edit /></ActionBtn>
                          <ActionBtn title="Delete" colorClass="hover:text-red-600 hover:bg-red-50" onClick={() => onDelete(c.airway_id)}><Icons.Trash /></ActionBtn>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="px-5 py-3 bg-slate-50 border-t border-slate-100 flex justify-between">
                <span className="text-xs text-slate-400">Showing <b className="text-slate-600">{filtered.length}</b> of <b className="text-slate-600">{challans.length}</b> challans</span>
                <span className="text-xs text-slate-400">Click any row to view challan</span>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}