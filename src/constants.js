// ── App Constants ─────────────────────────────────────────────

export const COMPANY = {
  name:    "Airways Transit Services",
  address: "Shop No 7 Golden Plaza Model Town Link Road Lahore-Pakistan",
  phone:   "03263111182",
}

export const AGENTS = ["DHL", "TCS", "FedEx", "UPS", "Leopards", "M&P", "TRAX"]

export const ORIGINS = [
  "Lahore", "Karachi", "Islamabad", 
  "Peshawar", "Quetta", "Multan", "Faisalabad",
]

export const COUNTRIES = [
  "Pakistan", "USA", "UK", "UAE", "Saudi Arabia",
  "Canada", "Australia", "Germany", "China",
  "France", "Italy", "Turkey", "Malaysia",
]

export const STATUSES = ["Pending", "In Transit", "Delivered", "Cancelled"]

export const STATUS_STYLE = {
  Pending:      { bg: "bg-amber-50",   text: "text-amber-700",   border: "border-amber-300",   dot: "bg-amber-400"   },
  "In Transit": { bg: "bg-blue-50",    text: "text-blue-700",    border: "border-blue-300",    dot: "bg-blue-500"    },
  Delivered:    { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-300", dot: "bg-emerald-500" },
  Cancelled:    { bg: "bg-red-50",     text: "text-red-700",     border: "border-red-300",     dot: "bg-red-500"     },
}

export const PAYMENT_MODES = ["Cash", "Credit", "Bank Transfer", "Cheque"]
export const INVOICE_TYPES = ["Commercial Invoice", "Personal", "Gift", "Sample"]
export const DOCS_TYPES    = ["Documents", "Non-Documents", "Parcel"]