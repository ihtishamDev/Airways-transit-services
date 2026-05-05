import Navbar from '../components/Navbar'
import { Badge, OutlineBtn, PrimaryBtn, Icons } from '../components/UI'
import { STATUSES, COMPANY } from '../constants'
import { downloadHTML } from '../utils'

function ChallanCopy({ challan, copyLabel, copyNum }) {
  return (
    <div className="bg-white border-2 rounded-2xl overflow-hidden text-xs shadow-xl print-challan"
      style={{ borderColor: '#0d1b3e' }}>

      {/* Navy Header */}
      <div className="p-4 border-b-2" style={{ background: 'linear-gradient(135deg,#060d1f,#0d1b3e,#1a2f5a)', borderColor: '#1e3a8a' }}>
        <div className="font-black text-base tracking-tight text-white uppercase">{COMPANY.name}</div>
        <div className="text-blue-300 text-xs mt-0.5">{COMPANY.address}</div>
        <div className="text-blue-300 text-xs">CALL/WHATSAPP: {COMPANY.phone}</div>
      </div>

      {/* Orange Waybill Row */}
      <div className="flex justify-between items-center px-4 py-2.5 border-b"
        style={{ background: 'linear-gradient(135deg,#fff7ed,#ffedd5)', borderColor: '#fed7aa' }}>
        <div>
          <span className="font-bold text-slate-700">WAYBILL — </span>
          <span className="font-semibold text-orange-600">{challan.goods_description || "DOCS"}</span>
        </div>
        <span className="px-2.5 py-1 text-white rounded-lg font-bold text-xs"
          style={{ background: 'linear-gradient(135deg,#f97316,#ea580c)' }}>
          {challan.overseas_agents}
        </span>
      </div>

      {/* Label + Date */}
      <div className="px-4 py-2 bg-slate-50 border-b border-slate-200">
        <div className="text-slate-400 italic text-xs">{copyLabel}</div>
        <div className="flex justify-between mt-0.5">
          <span className="text-slate-600 text-xs">{challan.booking_datetime}</span>
          <span className="font-bold text-slate-700 text-xs">{challan.overseas_agents}</span>
        </div>
      </div>

      {/* Shipper */}
      <div className="border-b border-slate-200">
        <div className="flex justify-between px-4 py-1.5 border-b border-slate-200"
          style={{ background: '#f0f4f8' }}>
          <span className="font-bold text-xs" style={{ color: '#0d1b3e' }}>SHIPPER</span>
          <span className="font-bold text-xs" style={{ color: '#0d1b3e' }}>CONTACT</span>
        </div>
        <div className="flex justify-between px-4 py-3">
          <div>
            <div className="font-bold text-slate-900">{challan.shipper_name || "—"}</div>
            <div className="text-slate-500 mt-0.5">{challan.shipper_address || "—"}</div>
            <div className="text-slate-400">{challan.origin}</div>
          </div>
          <div className="text-right">
            <div className="font-semibold text-slate-700">{challan.shipper_contact || "—"}</div>
            <div className="text-slate-400 mt-0.5">NTN# {challan.shipper_ntn || "—"}</div>
          </div>
        </div>
      </div>

      {/* Receiver */}
      <div className="border-b border-slate-200">
        <div className="flex justify-between px-4 py-1.5 border-b border-slate-200" style={{ background: '#f0f4f8' }}>
          <span className="font-bold text-xs" style={{ color: '#0d1b3e' }}>RECEIVER</span>
          <span className="font-bold text-xs" style={{ color: '#0d1b3e' }}>CONTACT</span>
        </div>
        <div className="flex justify-between px-4 py-3">
          <div>
            <div className="font-bold text-slate-900">{challan.consignee_name || "—"}</div>
            {challan.consignee_company && <div className="text-slate-500">{challan.consignee_company}</div>}
            <div className="text-slate-500">{challan.consignee_address || "—"}</div>
            <div className="text-slate-400">{challan.consignee_country}</div>
          </div>
          <div className="text-right">
            <div className="font-semibold text-slate-700">{challan.consignee_mobile || "—"}</div>
            {challan.consignee_mobile2 && <div className="text-slate-400">{challan.consignee_mobile2}</div>}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="border-b border-slate-200">
        <div className="grid grid-cols-3 px-4 py-1.5 border-b border-slate-200" style={{ background: '#f0f4f8' }}>
          {["Product","Features","Value"].map(h => <span key={h} className="font-bold text-xs" style={{ color: '#0d1b3e' }}>{h}</span>)}
        </div>
        <div className="grid grid-cols-3 px-4 py-3 text-slate-700">
          <span>{challan.goods_description || "—"}</span>
          <span>{challan.payment_mode || "—"}</span>
          <span>{challan.custom_value || "—"}</span>
        </div>
      </div>

      {/* Shipment Ref */}
      <div className="border-b border-slate-200">
        <div className="px-4 py-1.5 border-b border-slate-200 font-bold text-xs" style={{ background: '#f0f4f8', color: '#0d1b3e' }}>SHIPMENT DETAILS</div>
        <div className="px-4 py-2 text-slate-500 text-xs">Reference: <span className="font-semibold text-slate-700">{challan.shipper_name || "—"}</span></div>
      </div>

      {/* Weight & Price */}
      <div className="border-b border-slate-200">
        <div className="flex justify-between px-4 py-1.5 border-b border-slate-200" style={{ background: '#f0f4f8' }}>
          <span className="font-bold text-xs" style={{ color: '#0d1b3e' }}>Pieces | Volume | Weight</span>
          <span className="font-bold text-xs" style={{ color: '#0d1b3e' }}>PRICE</span>
        </div>
        <div className="flex justify-between px-4 py-3">
          <span className="text-slate-700">{challan.goods_pieces||0} | {challan.goods_volume||"0.00"} | {challan.goods_weight||"0.0"} kg</span>
          <span className="font-black text-emerald-700">PKR {challan.total_amount||"0.00"}</span>
        </div>
      </div>

      {/* Signature Row */}
      <div className="border-b border-slate-200">
        <div className="grid grid-cols-3 px-4 py-1.5 border-b border-slate-200" style={{ background: '#f0f4f8' }}>
          {["Name","Signature","Date"].map(h => <span key={h} className="font-bold text-xs" style={{ color: '#0d1b3e' }}>{h}</span>)}
        </div>
        <div className="grid grid-cols-3 px-4 py-5">
          <div className="border-b border-dashed border-slate-300 mr-3" />
          <div className="border-b border-dashed border-slate-300 mr-3" />
          <div className="text-slate-400 text-xs self-end">{challan.booking_datetime?.split(",")[0]}</div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-4 py-3"
        style={{ background: 'linear-gradient(135deg,#060d1f,#0d1b3e)' }}>
        <span className="font-bold text-blue-300 text-xs">WAYBILL #{copyNum}</span>
        <span className="font-mono-custom font-black text-orange-400 text-base tracking-wider">{challan.airway_id}</span>
      </div>
    </div>
  )
}

export default function ChallanView({ challan, onBack, onEdit, onDelete, onStatusChange }) {
  const handlePrint = () => window.print()

  const handleDownload = () => {
    const css = `
      body{font-family:sans-serif;background:#fff;padding:32px;display:flex;gap:24px;flex-wrap:wrap;}
      .box{border:2px solid #0d1b3e;border-radius:16px;overflow:hidden;width:340px;font-size:11px;}
      .hdr{padding:14px;background:linear-gradient(135deg,#060d1f,#0d1b3e,#1a2f5a);border-bottom:2px solid #1e3a8a;}
      .hdr-t{font-weight:900;font-size:13px;text-transform:uppercase;color:white;}
      .hdr-s{color:#93c5fd;font-size:10px;margin-top:2px;}
      .wb{display:flex;justify-content:space-between;align-items:center;padding:8px 14px;background:linear-gradient(135deg,#fff7ed,#ffedd5);border-bottom:1px solid #fed7aa;}
      .ag{background:linear-gradient(135deg,#f97316,#ea580c);color:white;padding:2px 8px;border-radius:6px;font-weight:700;font-size:10px;}
      .lbl{background:#f0f4f8;padding:6px 14px;border-bottom:1px solid #e2e8f0;font-size:10px;color:#64748b;}
      .sh{display:flex;justify-content:space-between;background:#f0f4f8;padding:5px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;font-size:10px;color:#0d1b3e;}
      .sb{display:flex;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #e2e8f0;}
      .g3h{display:grid;grid-template-columns:1fr 1fr 1fr;background:#f0f4f8;padding:5px 14px;border-bottom:1px solid #e2e8f0;font-weight:700;font-size:10px;color:#0d1b3e;}
      .g3b{display:grid;grid-template-columns:1fr 1fr 1fr;padding:10px 14px;border-bottom:1px solid #e2e8f0;color:#374151;}
      .ft{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:linear-gradient(135deg,#060d1f,#0d1b3e);}
      .aid{font-family:monospace;font-weight:900;color:#fb923c;font-size:15px;letter-spacing:2px;}
      .nm{font-weight:700;color:#111827;} .gr{color:#6b7280;font-size:10px;} .pr{font-weight:900;color:#065f46;}
    `
    const box = (label, num) => `
      <div class="box">
        <div class="hdr"><div class="hdr-t">${COMPANY.name}</div><div class="hdr-s">${COMPANY.address}</div><div class="hdr-s">CALL/WHATSAPP: ${COMPANY.phone}</div></div>
        <div class="wb"><span><b>WAYBILL — </b>${challan.goods_description||"DOCS"}</span><span class="ag">${challan.overseas_agents}</span></div>
        <div class="lbl">${label} &nbsp;|&nbsp; ${challan.booking_datetime}</div>
        <div class="sh"><span>SHIPPER</span><span>CONTACT</span></div>
        <div class="sb"><div><div class="nm">${challan.shipper_name||"—"}</div><div class="gr">${challan.shipper_address||""}</div><div class="gr">${challan.origin}</div></div><div style="text-align:right"><div>${challan.shipper_contact||"—"}</div><div class="gr">NTN# ${challan.shipper_ntn||"—"}</div></div></div>
        <div class="sh"><span>RECEIVER</span><span>CONTACT</span></div>
        <div class="sb"><div><div class="nm">${challan.consignee_name||"—"}</div><div class="gr">${challan.consignee_company||""}</div><div class="gr">${challan.consignee_address||""}</div><div class="gr">${challan.consignee_country}</div></div><div style="text-align:right"><div>${challan.consignee_mobile||"—"}</div><div class="gr">${challan.consignee_mobile2||""}</div></div></div>
        <div class="g3h"><span>Product</span><span>Features</span><span>Value</span></div>
        <div class="g3b"><span>${challan.goods_description||"—"}</span><span>${challan.payment_mode||"—"}</span><span>${challan.custom_value||"—"}</span></div>
        <div class="sh">SHIPMENT DETAILS</div>
        <div style="padding:8px 14px;border-bottom:1px solid #e2e8f0;color:#6b7280;font-size:10px">Reference: <b>${challan.shipper_name||"—"}</b></div>
        <div class="sh"><span>Pieces | Volume | Weight</span><span>PRICE</span></div>
        <div class="sb"><span>${challan.goods_pieces||0} | ${challan.goods_volume||"0.00"} | ${challan.goods_weight||"0.0"} kg</span><span class="pr">PKR ${challan.total_amount||"0.00"}</span></div>
        <div class="ft"><span style="font-weight:700;color:#93c5fd;font-size:10px">WAYBILL #${num}</span><span class="aid">${challan.airway_id}</span></div>
      </div>`
    downloadHTML(
      `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Challan ${challan.airway_id}</title><style>${css}</style></head><body>${box("Not attached to package",1)}${box("Attached to package",2)}</body></html>`,
      `Challan_${challan.airway_id}.html`
    )
  }

  return (
    <div className="min-h-screen" style={{ background: '#eef2f7' }}>
      <Navbar showBack onBack={onBack} title={`Challan — #${challan.airway_id}`} />

      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7 anim-fade-up no-print">
          <div>
            <h1 className="text-2xl font-black tracking-tight" style={{ color: '#0d1b3e' }}>Challan View</h1>
            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
              <span className="font-mono-custom font-semibold text-sm text-orange-600">#{challan.airway_id}</span>
              <Badge status={challan.status} />
              <select value={challan.status} onChange={e => onStatusChange(challan.airway_id, e.target.value)}
                className="text-xs border-2 border-slate-200 rounded-lg px-2.5 py-1.5 bg-white cursor-pointer hover:border-orange-400 transition-all text-slate-600">
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <OutlineBtn onClick={() => onEdit(challan)} colorClass="border-blue-200 text-blue-700 hover:bg-blue-50">
              <Icons.Edit /> Edit
            </OutlineBtn>
            <OutlineBtn onClick={handlePrint} colorClass="border-slate-200 text-slate-600 hover:bg-slate-50">
              <Icons.Print /> Print
            </OutlineBtn>
            <PrimaryBtn onClick={handleDownload}>
              <Icons.Download /> Download
            </PrimaryBtn>
            <OutlineBtn onClick={() => { onDelete(challan.airway_id); onBack() }} colorClass="border-red-200 text-red-600 hover:bg-red-50">
              <Icons.Trash /> Delete
            </OutlineBtn>
          </div>
        </div>

        {/* Two Copies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 anim-fade-up" style={{ animationDelay: "80ms" }}>
          <div>
            <div className="flex items-center gap-2 mb-3 no-print">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Copy 1 — Not attached to package</span>
            </div>
            <ChallanCopy challan={challan} copyLabel="Not to be attached to package — Hand to Courier" copyNum={1} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-3 no-print">
              <div className="w-2 h-2 rounded-full bg-orange-500" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Copy 2 — Attached to package</span>
            </div>
            <ChallanCopy challan={challan} copyLabel="To be attached to package — Hand to Courier" copyNum={2} />
          </div>
        </div>
      </div>
    </div>
  )
}