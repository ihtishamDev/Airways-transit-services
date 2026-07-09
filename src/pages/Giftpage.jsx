import { useState } from 'react'
import Navbar from '../components/Navbar'
import { Inp, PrimaryBtn, OutlineBtn, Icons } from '../components/UI'

const emptyItem = () => ({
  description: '',
  qty: '',   
  unit_value: '', 
})

export default function GiftPage({ form, onSave, onBack }) {
  const [date]         = useState(new Date().toLocaleDateString('en-GB'))
  const [pieces,  setPieces]  = useState(form.gift_pieces  || '')
  const [weight,  setWeight]  = useState(form.gift_weight  || '')
  const [items,   setItems]   = useState(
    form.gift_items?.length ? form.gift_items : [emptyItem()]
  )

  // ── Items Table helpers ──────────────────────────────────────
  const setItem = (idx, key, val) =>
    setItems(prev => prev.map((it, i) => i === idx ? { ...it, [key]: val } : it))

  const addRow    = () => setItems(prev => [...prev, emptyItem()])
  const removeRow = idx => setItems(prev => prev.filter((_, i) => i !== idx))

  const subtotal = (it) => {
    const q = parseFloat(it.qty)       || 0
    const v = parseFloat(it.unit_value) || 0
    return (q * v).toFixed(2)
  }

  const invoiceTotal = items.reduce((sum, it) => {
    return sum + (parseFloat(it.qty)||0) * (parseFloat(it.unit_value)||0)
  }, 0).toFixed(2)

  const handleSave = () => {
    onSave({
      gift_pieces:       pieces,
      gift_weight:       weight,
      gift_items:        items,
      gift_invoice_total: invoiceTotal,
    })
  }

  const handlePrint = () => window.print()

  const handleDownload = () => {
    const rows = items.map((it, i) => `
      <tr>
        <td style="padding:8px 10px;border:1px solid #000;font-family:monospace;font-weight:700;font-size:11px;color:#000;">${form.airway_id}</td>
        <td style="padding:8px 10px;border:1px solid #000;">${it.description || ''}</td>
        <td style="padding:8px 10px;border:1px solid #000;text-align:center;">${it.qty || ''}</td>
        <td style="padding:8px 10px;border:1px solid #000;text-align:right;">${it.unit_value || ''}</td>
        <td style="padding:8px 10px;border:1px solid #000;text-align:right;font-weight:700;">${subtotal(it)}</td>
      </tr>`).join('')

    const html = `<!DOCTYPE html>
<html><head><meta charset="UTF-8">
<title>Gift Invoice ${form.airway_id}</title>
<style>
  body { font-family: Arial, sans-serif; padding: 32px; background: #fff; font-size: 12px; color: #000; }
  .title { font-size: 20px; font-weight: 900; text-align: center; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 4px; }
  .subtitle { text-align: center; font-size: 11px; color: #444; margin-bottom: 20px; }
  .header-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
  .section { border: 2px solid #000; border-radius: 8px; padding: 12px; }
  .section-title { font-weight: 900; font-size: 11px; text-transform: uppercase; border-bottom: 1px solid #000; padding-bottom: 6px; margin-bottom: 8px; }
  .row { display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 11px; }
  .label { color: #555; }
  .val { font-weight: 700; color: #000; }
  table { width: 100%; border-collapse: collapse; margin-top: 16px; }
  th { background: #000; color: #fff; padding: 8px 10px; text-align: left; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; }
  td { font-size: 11px; }
  .total-row td { background: #f0f0f0; font-weight: 900; border: 1px solid #000; padding: 8px 10px; }
  .made-in { margin-top: 16px; font-size: 11px; font-weight: 700; text-align: center; text-transform: uppercase; letter-spacing: 2px; }
</style>
</head>
<body>
  <div class="title">Airways Transit Services</div>
  <div class="subtitle">SHOP NO 7 GOLDEN PLAZA MODEL TOWN LINK ROAD LAHORE-PAKISTAN | CALL: 03263111182</div>
  <div style="text-align:center;font-size:16px;font-weight:900;letter-spacing:3px;margin-bottom:20px;border-top:2px solid #000;border-bottom:2px solid #000;padding:8px 0;">GIFT PROFORMA INVOICE</div>

  <div style="display:flex;justify-content:space-between;margin-bottom:16px;font-size:11px;">
    <div><span class="label">Date: </span><span class="val">${date}</span></div>
    <div><span class="label">Invoice No: </span><span class="val" style="font-family:monospace;">${form.airway_id}</span></div>
    <div><span class="label">Pieces: </span><span class="val">${pieces}</span></div>
    <div><span class="label">Total Weight: </span><span class="val">${weight} kg</span></div>
  </div>

  <div class="header-grid">
    <div class="section">
      <div class="section-title">Shipper Detail</div>
      <div class="row"><span class="val">${form.shipper_name || '—'}</span></div>
      <div class="row"><span>${form.shipper_address || '—'}</span></div>
      <div class="row"><span>${form.origin || '—'}</span></div>
    </div>
    <div class="section">
      <div class="section-title">Consignee Detail</div>
      <div class="row"><span class="val">${form.consignee_name || '—'}</span></div>
      <div class="row"><span>${form.consignee_address || '—'}</span></div>
      <div class="row"><span>${form.consignee_country || '—'}</span></div>
      <div class="row"><span class="label">PH# </span><span>${form.consignee_mobile || '—'}</span></div>
    </div>
  </div>

  <div style="text-align:center;font-weight:900;font-size:12px;text-transform:uppercase;margin-bottom:8px;letter-spacing:2px;">GIFT TO CONSIGNEE</div>

  <table>
    <thead>
      <tr>
        <th style="width:130px;">Airway ID</th>
        <th>Description of Goods</th>
        <th style="width:60px;text-align:center;">Qty</th>
        <th style="width:90px;text-align:right;">Unit Value</th>
        <th style="width:90px;text-align:right;">Subtotal</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
    <tfoot>
      <tr class="total-row">
        <td colspan="4" style="text-align:right;">INVOICE TOTAL</td>
        <td style="text-align:right;">PKR ${invoiceTotal}</td>
      </tr>
    </tfoot>
  </table>
  <div class="made-in">Country of Manufacture: MADE IN PAKISTAN</div>
</body></html>`

    const blob = new Blob([html], { type: 'text/html' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `GiftInvoice_${form.airway_id}.html`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  // ── INPUT STYLE ───────────────────────────────────────────────
  const inp = "w-full px-3 py-2 text-sm bg-white border-2 border-slate-200 rounded-xl text-slate-800 placeholder-slate-300 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all"

  return (
    <div className="min-h-screen page-bg">
      <Navbar showBack onBack={onBack} title="Gift Proforma Invoice" />

      <div className="max-w-4xl mx-auto px-6 py-8">

        {/* ── Page Header ──────────────────────────────────────── */}
        <div className="rounded-3xl p-8 mb-6 text-center anim-fade-up no-print"
          style={{ background: 'linear-gradient(135deg,#0d1b3e 0%,#1a2f5a 50%,#1e3a8a 100%)', boxShadow: '0 8px 32px rgba(13,27,62,0.3)' }}>
          <div className="text-5xl mb-3">🎁</div>
          <h1 className="text-2xl font-black text-white tracking-tight">Gift Proforma Invoice</h1>
          <p className="text-blue-300 text-sm mt-1">Fill in the gift shipment details below</p>
          <div className="flex items-center justify-center gap-6 mt-4 flex-wrap">
            <div className="px-4 py-2 rounded-xl" style={{ background:'rgba(245,158,11,0.15)', border:'1px solid rgba(245,158,11,0.4)' }}>
              <span className="text-yellow-400 text-xs font-bold">Invoice No: </span>
              <span className="text-white text-xs font-mono font-bold">{form.airway_id}</span>
            </div>
            <div className="px-4 py-2 rounded-xl" style={{ background:'rgba(255,255,255,0.1)', border:'1px solid rgba(255,255,255,0.2)' }}>
              <span className="text-blue-300 text-xs font-bold">Date: </span>
              <span className="text-white text-xs font-bold">{date}</span>
            </div>
          </div>
        </div>

        {/* ── Invoice Meta ─────────────────────────────────────── */}
        <div className="form-card p-6 mb-5 anim-fade-up" style={{ animationDelay:'60ms' }}>
          <div className="flex items-center gap-3 mb-5 pb-4 border-b-2 border-slate-100">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background:'linear-gradient(135deg,#f59e0b,#d97706)' }}>📄</div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Invoice Information</h3>
              <p className="text-xs text-slate-400">Basic shipment details</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Invoice Number</label>
              <input value={form.airway_id} readOnly className={inp + " bg-slate-50 text-amber-700 font-mono font-bold"} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Date</label>
              <input value={date} readOnly className={inp + " bg-slate-50"} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Number of Pieces</label>
              <input type="number" placeholder="0" value={pieces} onChange={e => setPieces(e.target.value)} className={inp} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Weight (kg)</label>
              <input type="number" placeholder="0.0" value={weight} onChange={e => setWeight(e.target.value)} className={inp} />
            </div>
          </div>
        </div>

        {/* ── Shipper & Consignee ───────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

          {/* Shipper */}
          <div className="form-card p-6 anim-fade-up" style={{ animationDelay:'120ms' }}>
            <div className="flex items-center gap-3 mb-4 pb-4 border-b-2 border-slate-100">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ background:'linear-gradient(135deg,#0d1b3e,#1d4ed8)' }}>🏢</div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Shipper Detail</h3>
                <p className="text-xs text-slate-400">Auto-filled from booking</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Name</div>
                <div className="font-bold text-slate-800">{form.shipper_name || '—'}</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Address</div>
                <div className="text-slate-700 text-sm">{form.shipper_address || '—'}</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Origin</div>
                <div className="text-slate-700 text-sm">{form.origin || '—'}</div>
              </div>
            </div>
          </div>

          {/* Consignee */}
          <div className="form-card p-6 anim-fade-up" style={{ animationDelay:'180ms' }}>
            <div className="flex items-center gap-3 mb-4 pb-4 border-b-2 border-slate-100">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ background:'linear-gradient(135deg,#059669,#047857)' }}>📬</div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Consignee Detail</h3>
                <p className="text-xs text-slate-400">Auto-filled from booking</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Name</div>
                <div className="font-bold text-slate-800">{form.consignee_name || '—'}</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Address</div>
                <div className="text-slate-700 text-sm">{form.consignee_address || '—'}</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-xs text-slate-400 uppercase tracking-wider font-bold mb-1">Country & Phone</div>
                <div className="text-slate-700 text-sm">{form.consignee_country} &nbsp;|&nbsp; PH# {form.consignee_mobile || '—'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Gift to Consignee Label ───────────────────────────── */}
        <div className="flex items-center justify-center mb-5 anim-fade-up" style={{ animationDelay:'220ms' }}>
          <div className="px-8 py-3 rounded-2xl border-2 font-black text-sm tracking-widest uppercase"
            style={{ background:'linear-gradient(135deg,#fef3c7,#fde68a)', borderColor:'#f59e0b', color:'#92400e' }}>
            🎁 GIFT TO CONSIGNEE
          </div>
        </div>

        {/* ── Items Table ───────────────────────────────────────── */}
        <div className="form-card p-6 mb-5 anim-fade-up" style={{ animationDelay:'260ms' }}>
          <div className="flex items-center justify-between mb-5 pb-4 border-b-2 border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                style={{ background:'linear-gradient(135deg,#7c3aed,#6d28d9)' }}>📦</div>
              <div>
                <h3 className="font-bold text-slate-800 text-sm">Items Table</h3>
                <p className="text-xs text-slate-400">Detailed description of goods</p>
              </div>
            </div>
            <button onClick={addRow}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border-2 transition-all"
              style={{ background:'linear-gradient(135deg,#0d1b3e,#1d4ed8)', borderColor:'#1d4ed8', color:'white' }}>
              <Icons.Plus /> Add Row
            </button>
          </div>

          {/* Table Header */}
          <div className="rounded-xl overflow-hidden border-2 border-slate-200">
            <div className="grid text-xs font-black uppercase tracking-wider text-white py-3 px-2"
              style={{ gridTemplateColumns:'160px 1fr 80px 110px 110px 40px', background:'linear-gradient(135deg,#0d1b3e,#1a2f5a)' }}>
              <div className="px-2">Airway ID</div>
              <div className="px-2">Description of Goods</div>
              <div className="px-2 text-center">Qty</div>
              <div className="px-2 text-right">Unit Value</div>
              <div className="px-2 text-right">Subtotal</div>
              <div />
            </div>

            {/* Table Rows */}
            <div className="divide-y divide-slate-100">
              {items.map((it, idx) => (
                <div key={idx}
                  className="grid items-center py-2 px-2 hover:bg-amber-50 transition-colors"
                  style={{ gridTemplateColumns:'160px 1fr 80px 110px 110px 40px' }}>

                  {/* Airway ID (read-only) */}
                  <div className="px-2">
                    <div className="px-3 py-2 bg-slate-50 rounded-lg border border-slate-200 font-mono font-bold text-xs text-amber-700 tracking-wider">
                      {form.airway_id}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="px-2">
                    <input
                      placeholder="e.g. LEATHER BAG"
                      value={it.description}
                      onChange={e => setItem(idx, 'description', e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border-2 border-slate-200 rounded-lg
                                 text-slate-800 placeholder-slate-300 focus:border-amber-400 transition-all"
                    />
                  </div>

                  {/* Qty */}
                  <div className="px-2">
                    <input type="number" placeholder="0" value={it.qty}
                      onChange={e => setItem(idx, 'qty', e.target.value)}
                      className="w-full px-2 py-2 text-sm bg-white border-2 border-slate-200 rounded-lg
                                 text-center text-slate-800 placeholder-slate-300 focus:border-amber-400 transition-all"
                    />
                  </div>

                  {/* Unit Value */}
                  <div className="px-2">
                    <input type="number" placeholder="0.00" value={it.unit_value}
                      onChange={e => setItem(idx, 'unit_value', e.target.value)}
                      className="w-full px-2 py-2 text-sm bg-white border-2 border-slate-200 rounded-lg
                                 text-right text-slate-800 placeholder-slate-300 focus:border-amber-400 transition-all"
                    />
                  </div>

                  {/* Subtotal (auto) */}
                  <div className="px-2">
                    <div className="px-3 py-2 bg-emerald-50 border-2 border-emerald-200 rounded-lg font-bold text-emerald-700 text-sm text-right">
                      {subtotal(it)}
                    </div>
                  </div>

                  {/* Remove */}
                  <div className="px-1 flex justify-center">
                    {items.length > 1 && (
                      <button onClick={() => removeRow(idx)}
                        className="w-7 h-7 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-50 hover:text-red-600 transition-all">
                        <Icons.Trash />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Invoice Total Row */}
            <div className="grid items-center py-3 px-2 border-t-2 border-slate-800"
              style={{ gridTemplateColumns:'160px 1fr 80px 110px 110px 40px', background:'#0d1b3e' }}>
              <div className="px-2 col-span-4 text-right font-black text-white text-xs uppercase tracking-wider">
                Invoice Total
              </div>
              <div className="px-2">
                <div className="px-3 py-2 rounded-lg font-black text-sm text-right"
                  style={{ background:'linear-gradient(135deg,#f59e0b,#d97706)', color:'white' }}>
                  PKR {invoiceTotal}
                </div>
              </div>
              <div />
            </div>
          </div>

          {/* MADE IN PAKISTAN */}
          <div className="mt-4 text-center text-xs font-bold text-slate-500 uppercase tracking-widest">
            Country of Manufacture: <span className="text-slate-800">MADE IN PAKISTAN</span>
          </div>
        </div>

        {/* ── Action Buttons ────────────────────────────────────── */}
        <div className="flex flex-wrap justify-end gap-3 pb-8 anim-fade-up no-print" style={{ animationDelay:'320ms' }}>
          <OutlineBtn onClick={onBack}>Cancel</OutlineBtn>
          <OutlineBtn onClick={handlePrint} colorClass="border-slate-300 text-slate-600 hover:bg-slate-50">
            <Icons.Print /> Print
          </OutlineBtn>
          <OutlineBtn onClick={handleDownload} colorClass="border-blue-200 text-blue-700 hover:bg-blue-50">
            <Icons.Download /> Download
          </OutlineBtn>
          <PrimaryBtn onClick={handleSave} className="px-8">
            <Icons.Check /> Save & Return
          </PrimaryBtn>
        </div>
      </div>
    </div>
  )
}