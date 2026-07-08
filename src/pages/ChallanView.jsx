import Navbar from '../components/Navbar'
import { Badge, OutlineBtn, PrimaryBtn, Icons } from '../components/UI'
import { STATUSES, COMPANY } from '../constants'
import { downloadHTML } from '../utils'

// ── Barcode SVG ───────────────────────────────────────────────
function BarcodeDisplay({ value, height = 36 }) {
  const bars = value.split('').flatMap(ch => {
    const code = ch.charCodeAt(0)
    return [
      (code >> 5) & 1 ? 3 : 1,
      (code >> 4) & 1 ? 1 : 2,
      (code >> 3) & 1 ? 3 : 1,
      (code >> 2) & 1 ? 1 : 2,
      (code >> 1) & 1 ? 2 : 1,
      1,
    ]
  })
  let x = 0
  const rects = bars.map((w, i) => {
    const rect = i % 2 === 0
      ? <rect key={i} x={x} y={0} width={w} height={height} fill="#fff" />
      : null
    x += w
    return rect
  })
  const totalW = x
  return (
    <svg
      width={Math.min(totalW, 140)}
      height={height}
      viewBox={`0 0 ${totalW} ${height}`}
      preserveAspectRatio="none"
      style={{ width: '100%', maxWidth: 140, display: 'block' }}
    >
      <rect x={0} y={0} width={totalW} height={height} fill="#000" />
      {rects}
    </svg>
  )
}

// ── Barcode HTML for download ─────────────────────────────────
function barcodeHTML(value) {
  const bars = value.split('').flatMap(ch => {
    const code = ch.charCodeAt(0)
    return [(code>>5)&1?3:1,(code>>4)&1?1:2,(code>>3)&1?3:1,(code>>2)&1?1:2,(code>>1)&1?2:1,1]
  })
  let x = 0
  let totalW = 0
  const rects = bars.map((w, i) => {
    const r = i % 2 === 0
      ? `<rect x="${x}" y="0" width="${w}" height="36" fill="#fff"/>`
      : ''
    x += w; totalW = x; return r
  }).join('')
  return `
    <svg width="${Math.min(totalW,140)}" height="36"
      viewBox="0 0 ${totalW} 36"
      preserveAspectRatio="none"
      style="width:100%;max-width:140px;display:block;">
      <rect x="0" y="0" width="${totalW}" height="36" fill="#000"/>
      ${rects}
    </svg>`
}

// ── Single Challan Copy ───────────────────────────────────────
function ChallanCopy({ challan, copyLabel, copyNum }) {
  return (
    <div className="bg-white border-2 border-black rounded-2xl overflow-hidden text-xs shadow-xl print-challan">

      {/* Header */}
      <div className="p-4 border-b-2 border-black" style={{ background: '#000' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="ATS"
              className="w-12 h-12 object-contain bg-white rounded-lg p-1 flex-shrink-0"
              onError={e => { e.target.style.display = 'none' }} />
            <div>
              <div className="font-black text-sm uppercase tracking-tight text-white">{COMPANY.name}</div>
              <div className="text-gray-400 text-xs mt-0.5">{COMPANY.address}</div>
              <div className="text-gray-400 text-xs">For Queries: {COMPANY.phone}</div>
            </div>
          </div>
          <img src="/logo.png" alt="ATS"
            className="w-14 h-14 object-contain bg-white rounded-xl p-1 flex-shrink-0"
            onError={e => { e.target.style.display = 'none' }} />
        </div>
      </div>

      {/* Waybill Row */}
      <div className="flex justify-between items-center px-4 py-2 bg-gray-100 border-b-2 border-black">
        <div>
          <span className="font-black text-black">WAYBILL — </span>
          <span className="font-semibold text-black">{challan.goods_description || "DOCS"}</span>
        </div>
        <div className="flex items-center gap-2">
          <img src={`/${(challan.overseas_agents||'').toLowerCase()}.png`}
            alt={challan.overseas_agents} className="h-6 object-contain"
            onError={e => { e.target.style.display = 'none' }} />
          <span className="px-3 py-1 bg-black text-white rounded-lg font-black text-xs">
            {challan.overseas_agents}
          </span>
        </div>
      </div>

      {/* Copy Label */}
      <div className="px-4 py-2 bg-gray-50 border-b border-black">
        <div className="text-gray-500 italic text-xs">{copyLabel}</div>
        <div className="flex justify-between mt-0.5">
          <span className="text-black text-xs font-semibold">{challan.booking_datetime}</span>
          <span className="font-black text-black text-xs">{challan.overseas_agents}</span>
        </div>
      </div>

      {/* Shipper */}
      <div className="border-b border-black">
        <div className="flex justify-between px-4 py-1.5 border-b border-black" style={{ background: '#e5e5e5' }}>
          <span className="font-black text-xs text-black">SHIPPER</span>
          <span className="font-black text-xs text-black">CONTACT</span>
        </div>
        <div className="flex justify-between px-4 py-3">
          <div>
            <div className="font-black text-black">{challan.shipper_name || "—"}</div>
            <div className="text-gray-600 mt-0.5">{challan.shipper_address || "—"}</div>
            <div className="text-gray-500">{challan.origin}</div>
          </div>
          <div className="text-right">
            <div className="font-bold text-black">{challan.shipper_contact || "—"}</div>
            <div className="text-gray-500 mt-0.5">NTN# {challan.shipper_ntn || "—"}</div>
          </div>
        </div>
      </div>

      {/* Receiver */}
      <div className="border-b border-black">
        <div className="flex justify-between px-4 py-1.5 border-b border-black" style={{ background: '#e5e5e5' }}>
          <span className="font-black text-xs text-black">RECEIVER</span>
          <span className="font-black text-xs text-black">CONTACT</span>
        </div>
        <div className="flex justify-between px-4 py-3">
          <div>
            <div className="font-black text-black">{challan.consignee_name || "—"}</div>
            {challan.consignee_company && <div className="text-gray-600">{challan.consignee_company}</div>}
            <div className="text-gray-600">{challan.consignee_address || "—"}</div>
            <div className="text-gray-500">{challan.consignee_country}</div>
          </div>
          <div className="text-right">
            <div className="font-bold text-black">{challan.consignee_mobile || "—"}</div>
            {challan.consignee_mobile2 && <div className="text-gray-500">{challan.consignee_mobile2}</div>}
          </div>
        </div>
      </div>

      {/* Product */}
      <div className="border-b border-black">
        <div className="grid grid-cols-3 px-4 py-1.5 border-b border-black" style={{ background: '#e5e5e5' }}>
          {['Product','Features','Value'].map(h => (
            <span key={h} className="font-black text-xs text-black">{h}</span>
          ))}
        </div>
        <div className="grid grid-cols-3 px-4 py-3 text-black">
          <span>{challan.goods_description || "—"}</span>
          <span>{challan.payment_mode || "—"}</span>
          <span>{challan.custom_value || "—"}</span>
        </div>
      </div>

      {/* Gift block */}
      {challan.invoice_type === 'Gift' && challan.gift_sender_name && (
        <div className="border-b border-black">
          <div className="px-4 py-1.5 border-b border-black font-black text-xs text-black"
            style={{ background: '#e5e5e5' }}>
            🎁 GIFT DECLARATION
          </div>
          <div className="px-4 py-2 grid grid-cols-2 gap-2 text-black">
            <div><span className="text-gray-500 text-xs">From: </span><span className="font-bold">{challan.gift_sender_name}</span></div>
            <div><span className="text-gray-500 text-xs">To: </span><span className="font-bold">{challan.gift_receiver_name}</span></div>
            <div className="col-span-2"><span className="text-gray-500 text-xs">Occasion: </span><span className="font-bold">{challan.gift_occasion}</span></div>
          </div>
        </div>
      )}

      {/* Shipment Details */}
      <div className="border-b border-black">
        <div className="px-4 py-1.5 border-b border-black font-black text-xs text-black"
          style={{ background: '#e5e5e5' }}>
          SHIPMENT DETAILS
        </div>
        <div className="px-4 py-2 text-black text-xs">
          Reference: <span className="font-bold">{challan.shipper_name || "—"}</span>
        </div>
      </div>

      {/* Weight & Price */}
      <div className="border-b border-black">
        <div className="flex justify-between px-4 py-1.5 border-b border-black"
          style={{ background: '#e5e5e5' }}>
          <span className="font-black text-xs text-black">Pieces | Volume | Weight</span>
          <span className="font-black text-xs text-black">PRICE</span>
        </div>
        <div className="flex justify-between px-4 py-3 text-black">
          <span>{challan.goods_pieces||0} | {challan.goods_volume||"0.00"} | {challan.goods_weight||"0.0"} kg</span>
          <span className="font-black">PKR {challan.total_amount||"0.00"}</span>
        </div>
      </div>

      {/* Signature */}
      <div className="border-b border-black">
        <div className="grid grid-cols-3 px-4 py-1.5 border-b border-black"
          style={{ background: '#e5e5e5' }}>
          {['Name','Signature','Date'].map(h => (
            <span key={h} className="font-black text-xs text-black">{h}</span>
          ))}
        </div>
        <div className="flex items-end justify-between px-4 py-2 gap-3">
          <div className="flex-1" />
          <div className="flex-1" />
          <div className="text-black text-xs font-semibold whitespace-nowrap">
            {challan.booking_datetime?.split(",")[0]}
          </div>
        </div>
      </div>

      {/* ── Footer: Logo + Company + Barcode ── */}
      <div className="flex items-center justify-between px-4 py-3" style={{ background: '#000' }}>
        {/* Left: logo + name */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <img src="/logo.png" alt="ATS"
            className="w-6 h-6 object-contain bg-white rounded p-0.5 flex-shrink-0"
            onError={e => { e.target.style.display = 'none' }} />
          <span className="font-bold text-white text-xs whitespace-nowrap">AIRWAYS TRANSIT</span>
        </div>

        {/* Center: Barcode only */}
        <div className="flex-1 flex justify-center px-3">
          <BarcodeDisplay value={challan.airway_id} height={32} />
        </div>

        {/* Right: Airway ID number */}
        <span className="font-mono font-black text-white text-sm tracking-wider whitespace-nowrap flex-shrink-0">
          {challan.airway_id}
        </span>
      </div>

    </div>
  )
}

// ── Main View Page ────────────────────────────────────────────
export default function ChallanView({ challan, onBack, onEdit, onDelete, onStatusChange }) {
  const handlePrint = () => window.print()

  const handleDownload = () => {
    const bc = barcodeHTML(challan.airway_id)

    const gift = (challan.invoice_type === 'Gift' && challan.gift_sender_name) ? `
      <div class="sec-lbl">🎁 GIFT DECLARATION</div>
      <div style="padding:8px 14px;border-bottom:1px solid #000;color:#000;
                  display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:11px;">
        <div><span style="color:#666">From: </span><b>${challan.gift_sender_name}</b></div>
        <div><span style="color:#666">To: </span><b>${challan.gift_receiver_name}</b></div>
        <div style="grid-column:1/-1">
          <span style="color:#666">Occasion: </span><b>${challan.gift_occasion}</b>
        </div>
      </div>` : ''

    const css = `
      body{font-family:Arial,sans-serif;background:#fff;padding:24px;
           display:flex;gap:20px;flex-wrap:wrap;margin:0;}
      .box{border:2px solid #000;border-radius:14px;overflow:hidden;
           width:340px;font-size:11px;background:white;}
      .hdr{padding:14px;background:#000;border-bottom:2px solid #000;
           display:flex;justify-content:space-between;align-items:center;}
      .hdr-info .hdr-t{font-weight:900;font-size:13px;text-transform:uppercase;color:#fff;}
      .hdr-info .hdr-s{color:#aaa;font-size:9px;margin-top:2px;}
      .hdr-logo{display:flex;align-items:center;justify-content:flex-end;}
      .wb{display:flex;justify-content:space-between;align-items:center;
          padding:7px 14px;background:#e5e5e5;border-bottom:2px solid #000;}
      .ag{background:#000;color:white;padding:2px 8px;border-radius:6px;
          font-weight:900;font-size:10px;}
      .lbl-row{background:#f5f5f5;padding:5px 14px;border-bottom:1px solid #000;
               font-size:10px;color:#555;}
      .sh{display:flex;justify-content:space-between;background:#e5e5e5;
          padding:5px 14px;border-bottom:1px solid #000;font-weight:900;
          font-size:10px;color:#000;}
      .sb{display:flex;justify-content:space-between;padding:10px 14px;
          border-bottom:1px solid #000;color:#000;}
      .g3h{display:grid;grid-template-columns:1fr 1fr 1fr;background:#e5e5e5;
           padding:5px 14px;border-bottom:1px solid #000;font-weight:900;
           font-size:10px;color:#000;}
      .g3b{display:grid;grid-template-columns:1fr 1fr 1fr;padding:10px 14px;
           border-bottom:1px solid #000;color:#000;}
      .sec-lbl{background:#e5e5e5;padding:5px 14px;border-bottom:1px solid #000;
               font-weight:900;font-size:10px;color:#000;}
      .ft{display:flex;justify-content:space-between;align-items:center;
          padding:8px 14px;background:#000;}
      .ft-left{display:flex;align-items:center;gap:6px;}
      .ft-name{font-weight:700;font-size:10px;color:#fff;white-space:nowrap;}
      .ft-center{flex:1;display:flex;justify-content:center;padding:0 8px;}
      .ft-id{font-family:monospace;font-weight:900;color:#fff;
             font-size:13px;letter-spacing:2px;white-space:nowrap;}
      .nm{font-weight:900;color:#000;}
      .gr{color:#666;font-size:10px;}
      .pr{font-weight:900;color:#000;}
    `

    const box = (label, num) => `
      <div class="box">
        <div class="hdr">
          <div class="hdr-info">
            <div class="hdr-t">${COMPANY.name}</div>
            <div class="hdr-s">${COMPANY.address}</div>
            <div class="hdr-s">For Queries: ${COMPANY.phone}</div>
          </div>
          <div class="hdr-logo">
            <img src="logo.png" alt="ATS"
              style="width:56px;height:56px;object-fit:contain;background:white;border-radius:8px;padding:4px;" />
          </div>
        </div>
        <div class="wb">
          <span><b>WAYBILL — </b>${challan.goods_description||"DOCS"}</span>
          <span class="ag">${challan.overseas_agents}</span>
        </div>
        <div class="lbl-row"><i>${label}</i> &nbsp;|&nbsp; ${challan.booking_datetime}</div>
        <div class="sh"><span>SHIPPER</span><span>CONTACT</span></div>
        <div class="sb">
          <div>
            <div class="nm">${challan.shipper_name||"—"}</div>
            <div class="gr">${challan.shipper_address||""}</div>
            <div class="gr">${challan.origin}</div>
          </div>
          <div style="text-align:right">
            <div class="nm">${challan.shipper_contact||"—"}</div>
            <div class="gr">NTN# ${challan.shipper_ntn||"—"}</div>
          </div>
        </div>
        <div class="sh"><span>RECEIVER</span><span>CONTACT</span></div>
        <div class="sb">
          <div>
            <div class="nm">${challan.consignee_name||"—"}</div>
            <div class="gr">${challan.consignee_company||""}</div>
            <div class="gr">${challan.consignee_address||""}</div>
            <div class="gr">${challan.consignee_country}</div>
          </div>
          <div style="text-align:right">
            <div class="nm">${challan.consignee_mobile||"—"}</div>
            <div class="gr">${challan.consignee_mobile2||""}</div>
          </div>
        </div>
        <div class="g3h"><span>Product</span><span>Features</span><span>Value</span></div>
        <div class="g3b">
          <span>${challan.goods_description||"—"}</span>
          <span>${challan.payment_mode||"—"}</span>
          <span>${challan.custom_value||"—"}</span>
        </div>
        ${gift}
        <div class="sec-lbl">SHIPMENT DETAILS</div>
        <div style="padding:6px 14px;border-bottom:1px solid #000;color:#666;font-size:10px">
          Reference: <b style="color:#000">${challan.shipper_name||"—"}</b>
        </div>
        <div class="sh"><span>Pieces | Volume | Weight</span><span>PRICE</span></div>
        <div class="sb">
          <span>${challan.goods_pieces||0} | ${challan.goods_volume||"0.00"} | ${challan.goods_weight||"0.0"} kg</span>
          <span class="pr">PKR ${challan.total_amount||"0.00"}</span>
        </div>
        <div class="g3h"><span>Name</span><span>Signature</span><span>Date</span></div>
        <div style="padding:20px 14px;border-bottom:1px solid #000;
                    display:grid;grid-template-columns:1fr 1fr 1fr;">
          <div style="border-bottom:1px dashed #000;margin-right:12px;height:20px;"></div>
          <div style="border-bottom:1px dashed #000;margin-right:12px;height:20px;"></div>
          <div style="font-size:10px;color:#000;align-self:flex-end;">
            ${challan.booking_datetime?.split(",")[0]||''}
          </div>
        </div>
        <div class="ft">
          <div class="ft-left">
            <span class="ft-name">AIRWAYS TRANSIT</span>
          </div>
          <div class="ft-center">${bc}</div>
          <div class="ft-id">${challan.airway_id}</div>
        </div>
      </div>`

    downloadHTML(
      `<!DOCTYPE html>
       <html><head><meta charset="UTF-8">
       <title>Challan ${challan.airway_id}</title>
       <style>${css}</style></head>
       <body>
         ${box("Not attached to package — Hand to Courier", 1)}
         ${box("Attached to package — Hand to Courier", 2)}
       </body></html>`,
      `Challan_${challan.airway_id}.html`
    )
  }

  return (
    <div className="min-h-screen page-bg">
      <Navbar showBack onBack={onBack} title={`Challan — #${challan.airway_id}`} />

      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-7 anim-fade-up no-print">
          <div>
            <h1 className="text-2xl font-black tracking-tight" style={{ color: '#0d1b3e' }}>
              Challan View
            </h1>
            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
              <span className="font-mono-custom font-bold text-sm text-amber-600">
                #{challan.airway_id}
              </span>
              <Badge status={challan.status} />
              <select
                value={challan.status}
                onChange={e => onStatusChange(challan.airway_id, e.target.value)}
                className="text-xs border-2 border-slate-200 rounded-lg px-2.5 py-1.5 bg-white
                           cursor-pointer hover:border-amber-400 transition-all"
              >
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            <OutlineBtn
              onClick={() => onEdit(challan)}
              colorClass="border-blue-200 text-blue-700 hover:bg-blue-50"
            >
              <Icons.Edit /> Edit
            </OutlineBtn>
            <OutlineBtn onClick={handlePrint}>
              <Icons.Print /> Print
            </OutlineBtn>
            <PrimaryBtn onClick={handleDownload}>
              <Icons.Download /> Download
            </PrimaryBtn>
            <OutlineBtn
              onClick={() => { onDelete(challan.airway_id); onBack() }}
              colorClass="border-red-200 text-red-600 hover:bg-red-50"
            >
              <Icons.Trash /> Delete
            </OutlineBtn>
          </div>
        </div>

        {/* Two Copies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 anim-fade-up"
          style={{ animationDelay: '80ms' }}>
          <div>
            <div className="flex items-center gap-2 mb-3 no-print">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Copy 1 — Not attached
              </span>
            </div>
            <ChallanCopy
              challan={challan}
              copyLabel="Not to be attached to package — Hand to Courier"
              copyNum={1}
            />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-3 no-print">
              <div className="w-2 h-2 rounded-full bg-amber-500" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Copy 2 — Attached
              </span>
            </div>
            <ChallanCopy
              challan={challan}
              copyLabel="To be attached to package — Hand to Courier"
              copyNum={2}
            />
          </div>
        </div>
      </div>
    </div>
  )
}