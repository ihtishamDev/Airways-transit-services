// ── Utility Helpers ───────────────────────────────────────────

/** Generate random 8-digit Airway ID */
export const genId = () =>
  Math.floor(10000000 + Math.random() * 90000000).toString()

/** Current date-time string */
export const nowStr = () =>
  new Date().toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })

/** Format number as PKR currency */
export const formatPKR = (val) =>
  val ? `PKR ${Number(val).toLocaleString()}` : "—"

/** Empty form template */
export const emptyForm = () => ({
  airway_id:          genId(),
  booking_datetime:   nowStr(),
  dhl_awb:            "",
  origin:             "Lahore",
  docs_description:   "",
  overseas_agents:    "DHL",
  customers:          "",
  payment_mode:       "",
  invoice_type:       "",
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
})

/** Download content as HTML file */
export const downloadHTML = (htmlContent, filename) => {
  const blob = new Blob([htmlContent], { type: "text/html" })
  const a    = document.createElement("a")
  a.href     = URL.createObjectURL(blob)
  a.download = filename
  a.click()
  URL.revokeObjectURL(a.href)
}