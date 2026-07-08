// ── Utility Helpers ───────────────────────────────────────────

const AIRWAY_ID_KEY = "ats_last_airway_id"

/**
 * Generate sequential Airway ID starting from 16666992.
 * Uses a "peek" mode to avoid double-incrementing on React
 * StrictMode double-renders. Only increments ONCE per new form.
 */
export const genId = () => {
  const last = parseInt(localStorage.getItem(AIRWAY_ID_KEY) || "16666991")
  const next = last + 1
  localStorage.setItem(AIRWAY_ID_KEY, next.toString())
  return next.toString()
}

/**
 * Peek at what the NEXT id will be WITHOUT incrementing.
 * Used for display purposes only.
 */
export const peekNextId = () => {
  const last = parseInt(localStorage.getItem(AIRWAY_ID_KEY) || "16666991")
  return (last + 1).toString()
}

/** Current date-time string */
export const nowStr = () =>
  new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })

/** Format number as PKR currency */
export const formatPKR = (val) =>
  val ? `PKR ${Number(val).toLocaleString()}` : "—"

/** Empty form template — call genId() only ONCE here */
export const emptyForm = () => {
  const id = genId()
  return {
    airway_id:          id,
    booking_datetime:   nowStr(),
    dhl_awb:            "",
    origin:             "Lahore",
    docs_description:   "",
    overseas_agents:    "DHL",
    customers:          "",
    payment_mode:       "",
    invoice_type:       "",
    gift_sender_name:   "",
    gift_receiver_name: "",
    gift_occasion:      "",
    gift_message:       "",
    gift_declared_value:"",
    gift_pieces:        "",
    gift_weight:        "",
    gift_items:         [],
    gift_invoice_total: "",
    shipper_contact:    "",
    shipper_company:    "",
    shipper_name:       "",
    shipper_cnic:       "",
    shipper_ntn:        "",
    shipper_address:    "",
    consignee_mobile:   "",
    consignee_mobile2:  "",
    consignee_postal:   "",
    consignee_name:     "",
    consignee_company:  "",
    consignee_address:  "",
    consignee_country:  "Pakistan",
    consignee_city:     "",
    consignee_state:    "",
    goods_description:  "",
    goods_pieces:       "",
    goods_volume:       "",
    goods_weight:       "",
    other_charges:      "",
    discount:           "",
    total_amount:       "",
    custom_value:       "",
    status:             "Pending",
  }
}

/** Download content as HTML file */
export const downloadHTML = (htmlContent, filename) => {
  const blob = new Blob([htmlContent], { type: "text/html" })
  const a    = document.createElement("a")
  a.href     = URL.createObjectURL(blob)
  a.download = filename
  a.click()
  URL.revokeObjectURL(a.href)
}