import { useState, useRef } from 'react'
import Navbar from '../components/Navbar'
import { SectionTitle, Inp, Sel, PrimaryBtn, OutlineBtn, Icons } from '../components/UI'
import { AGENTS, ORIGINS, COUNTRIES, PAYMENT_MODES, INVOICE_TYPES, DOCS_TYPES } from '../constants'
import { emptyForm } from '../utils'
import Giftpage from './Giftpage' 

export default function FormPage({ initial, onSubmit, onCancel }) {
  // useRef ensures emptyForm() is called ONCE even in React StrictMode
  const formRef = useRef(null)
  if (!formRef.current) {
    formRef.current = initial ? { ...initial } : emptyForm()
  }
  const [form, setForm] = useState(formRef.current)
  const [showGift, setShowGift] = useState(false)

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))
  const isEdit = !!initial

  const handleInvoiceChange = (val) => {
    set('invoice_type', val)
    if (val === 'Gift') setShowGift(true)
  }

  const handleGiftSave = (giftData) => {
    setForm(f => ({ ...f, ...giftData }))
    setShowGift(false)
  }

  if (showGift) {
    return <GiftPage form={form} onSave={handleGiftSave} onBack={() => setShowGift(false)} />
  }

  return (
    <div className="min-h-screen page-bg">
      <Navbar showBack onBack={onCancel} title={isEdit ? "Edit Challan" : "New Booking Form"} />

      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* Page Header */}
        <div className="flex items-center justify-between mb-7 anim-fade-up">
          <div>
            <h1 className="text-2xl font-black tracking-tight" style={{ color: '#0d1b3e' }}>
              {isEdit ? "Edit Challan" : "New Booking"}
            </h1>
            <p className="text-slate-400 text-sm mt-1">Fill in all shipment details and submit to generate challan</p>
          </div>
          <div className="text-right rounded-2xl px-5 py-3 border-2"
            style={{ background: 'linear-gradient(135deg,#fef3c7,#fef9ec)', borderColor: '#f59e0b' }}>
            <div className="text-xs font-bold uppercase tracking-widest text-amber-600">Airway ID</div>
            <div className="font-mono-custom text-xl font-bold text-amber-700 mt-0.5">{form.airway_id}</div>
          </div>
        </div>

        {/* Gift Banner */}
        {form.invoice_type === 'Gift' && (
          <div className="mb-5 p-4 rounded-2xl border-2 border-amber-300 flex items-center justify-between anim-fade-up"
            style={{ background: 'linear-gradient(135deg,#fef3c7,#fef9ec)' }}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎁</span>
              <div>
                <div className="font-bold text-amber-800 text-sm">Gift Declaration Saved</div>
                <div className="text-amber-600 text-xs">
                  {form.gift_sender_name
                    ? `From: ${form.gift_sender_name} → To: ${form.gift_receiver_name}`
                    : 'Gift details added'}
                </div>
              </div>
            </div>
            <button onClick={() => setShowGift(true)}
              className="px-4 py-2 rounded-xl text-xs font-bold border-2 border-amber-400 text-amber-700 hover:bg-amber-100 transition-all">
              Edit Gift Details
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* CONSIGNMENT INFO */}
          <div className="form-card p-6 anim-fade-up" style={{ animationDelay: '60ms' }}>
            <SectionTitle icon="📋" title="Consignment Information" subtitle="Shipment booking & routing details" />
            <div className="grid grid-cols-2 gap-4">
              <Inp label="Airway ID" value={form.airway_id} readOnly />
              <Inp label="DHL AWB No." value={form.dhl_awb} placeholder="Enter AWB number"
                onChange={e => set('dhl_awb', e.target.value)} />
              <Inp label="Booking Date/Time" value={form.booking_datetime} readOnly className="col-span-2" />
              <Sel label="Origin" value={form.origin} options={ORIGINS}
                onChange={e => set('origin', e.target.value)} />
              <Sel label="Docs Description" value={form.docs_description}
                options={[{ v: '', l: 'Nothing Selected' }, ...DOCS_TYPES]}
                onChange={e => set('docs_description', e.target.value)} />
              <Sel label="Overseas Agents" value={form.overseas_agents} options={AGENTS}
                onChange={e => set('overseas_agents', e.target.value)} />
              <Inp label="Customers" value={form.customers} placeholder="Customer name"
                onChange={e => set('customers', e.target.value)} />
              <Sel label="Payment Mode" value={form.payment_mode}
                options={[{ v: '', l: 'Nothing Selected' }, ...PAYMENT_MODES]}
                onChange={e => set('payment_mode', e.target.value)} />
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Invoice Type</label>
                <select value={form.invoice_type} onChange={e => handleInvoiceChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border-2 border-slate-200 rounded-xl
                             text-slate-800 cursor-pointer hover:border-blue-300 transition-all">
                  <option value="">Nothing Selected</option>
                  {INVOICE_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
                {form.invoice_type === 'Gift' && (
                  <button onClick={() => setShowGift(true)}
                    className="mt-1 flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700 transition-all">
                    <Icons.Gift /> Click to fill Gift Declaration →
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* SHIPPER INFO */}
          <div className="form-card p-6 anim-fade-up" style={{ animationDelay: '120ms' }}>
            <SectionTitle icon="🏢" title="Shipper Information" subtitle="Sender details & company info" />
            <div className="grid grid-cols-2 gap-4">
              <Inp label="Contact #" value={form.shipper_contact} placeholder="03XXXXXXXXX"
                onChange={e => set('shipper_contact', e.target.value)} />
              <Inp label="Shipper Company" value={form.shipper_company} placeholder="Company name"
                onChange={e => set('shipper_company', e.target.value)} />
              <Inp label="Person Name" value={form.shipper_name} placeholder="Full name"
                onChange={e => set('shipper_name', e.target.value)} />
              <Inp label="CNIC No." value={form.shipper_cnic} placeholder="XXXXX-XXXXXXX-X"
                onChange={e => set('shipper_cnic', e.target.value)} />
              <Inp label="NTN #" value={form.shipper_ntn} placeholder="NTN number"
                onChange={e => set('shipper_ntn', e.target.value)} />
              <Inp label="Address" value={form.shipper_address} placeholder="Full address"
                onChange={e => set('shipper_address', e.target.value)} className="col-span-2" />
            </div>
          </div>

          {/* CONSIGNEE INFO */}
          <div className="form-card p-6 anim-fade-up" style={{ animationDelay: '180ms' }}>
            <SectionTitle icon="📬" title="Consignee Information" subtitle="Receiver details & delivery address" />
            <div className="grid grid-cols-2 gap-4">
              <Inp label="Mobile" value={form.consignee_mobile} placeholder="03XXXXXXXXX"
                onChange={e => set('consignee_mobile', e.target.value)} />
              <Inp label="Mobile #2" value={form.consignee_mobile2} placeholder="03XXXXXXXXX"
                onChange={e => set('consignee_mobile2', e.target.value)} />
              <Inp label="Postal Code" value={form.consignee_postal} placeholder="Postal code"
                onChange={e => set('consignee_postal', e.target.value)} />
              <Inp label="Consignee Name" value={form.consignee_name} placeholder="Full name"
                onChange={e => set('consignee_name', e.target.value)} />
              <Inp label="Company Name" value={form.consignee_company} placeholder="Company"
                onChange={e => set('consignee_company', e.target.value)} />
              <Sel label="Country" value={form.consignee_country} options={COUNTRIES}
                onChange={e => set('consignee_country', e.target.value)} />
              <Inp label="City" value={form.consignee_city} placeholder="City"
                onChange={e => set('consignee_city', e.target.value)} />
              <Inp label="State" value={form.consignee_state} placeholder="State"
                onChange={e => set('consignee_state', e.target.value)} />
              <Inp label="Consignee Address" value={form.consignee_address} placeholder="Full address"
                onChange={e => set('consignee_address', e.target.value)} className="col-span-2" />
            </div>
          </div>

          {/* SHIPMENT BREAKDOWN */}
          <div className="form-card p-6 anim-fade-up" style={{ animationDelay: '240ms' }}>
            <SectionTitle icon="⚖️" title="Shipment Breakdown" subtitle="Goods details, weight & pricing" />
            <div className="grid grid-cols-2 gap-4">
              <Inp label="Description" value={form.goods_description} placeholder="Goods description"
                onChange={e => set('goods_description', e.target.value)} className="col-span-2" />
              <Inp label="Pieces" value={form.goods_pieces} type="number" placeholder="0"
                onChange={e => set('goods_pieces', e.target.value)} />
              <Inp label="Volume" value={form.goods_volume} type="number" placeholder="0.00"
                onChange={e => set('goods_volume', e.target.value)} />
              <Inp label="Weight (kg)" value={form.goods_weight} type="number" placeholder="0.0"
                onChange={e => set('goods_weight', e.target.value)} />
              <Inp label="Other Charges" value={form.other_charges} type="number" placeholder="0.00"
                onChange={e => set('other_charges', e.target.value)} />
              <Inp label="Discount" value={form.discount} type="number" placeholder="0.00"
                onChange={e => set('discount', e.target.value)} />
              <Inp label="Total Amount (PKR)" value={form.total_amount} type="number" placeholder="0.00"
                onChange={e => set('total_amount', e.target.value)} />
              <Inp label="Custom Value" value={form.custom_value} placeholder="Declared value"
                onChange={e => set('custom_value', e.target.value)} className="col-span-2" />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3 mt-6 pb-8 anim-fade-up" style={{ animationDelay: '300ms' }}>
          <OutlineBtn onClick={onCancel}>Cancel</OutlineBtn>
          <PrimaryBtn onClick={() => onSubmit(form)} className="px-8">
            <Icons.Check />
            {isEdit ? 'Update Challan' : 'Submit & Generate Challan'}
          </PrimaryBtn>
        </div>
      </div>
    </div>
  )
}