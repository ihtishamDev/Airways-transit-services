import { Icons, PrimaryBtn } from './UI'

export default function Navbar({ onNew, showBack, onBack, title, user, onLogout }) {
  return (
    <header className="sticky top-0 z-50 no-print"
      style={{
        background: 'linear-gradient(135deg, #060d1f 0%, #0d1b3e 40%, #1a2f5a 70%, #1e3a8a 100%)',
        boxShadow: '0 4px 24px rgba(13,27,62,0.35)'
      }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          {showBack && (
            <button onClick={onBack}
              className="w-9 h-9 rounded-xl border border-blue-600 flex items-center justify-center
                         text-blue-300 hover:border-yellow-400 hover:text-yellow-400 hover:bg-yellow-400/10 transition-all">
              <Icons.Back />
            </button>
          )}
          <div className="flex items-center gap-3">
            {/* Company Logo */}
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white flex items-center justify-center flex-shrink-0 shadow-lg"
              style={{ boxShadow: '0 0 0 2px rgba(245,158,11,0.5)' }}>
              <img src="/logo.png" alt="ATS Logo"
                className="w-9 h-9 object-contain"
                onError={e => {
                  e.target.style.display = 'none'
                  e.target.nextSibling.style.display = 'flex'
                }}
              />
              <div className="hidden w-9 h-9 items-center justify-center text-xs font-black text-blue-900">ATS</div>
            </div>
            <div>
              <div className="font-extrabold text-white text-sm leading-tight tracking-tight">
                Airways Transit Services
              </div>
              <div className="text-xs text-yellow-400 leading-tight font-medium">
                {title || 'Challan Management System'}
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {onNew && (
            <button onClick={onNew}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white transition-all"
              style={{
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                boxShadow: '0 4px 14px rgba(245,158,11,0.4)'
              }}>
              <Icons.Plus />
              New Form
            </button>
          )}
          {onLogout && (
            <div className="flex items-center gap-2">
              {user?.full_name && (
                <span className="hidden sm:inline text-xs font-semibold text-blue-200">
                  {user.full_name}
                </span>
              )}
              <button onClick={onLogout}
                className="px-4 py-2.5 rounded-xl font-bold text-xs text-blue-200 border border-blue-600
                           hover:border-yellow-400 hover:text-yellow-400 hover:bg-yellow-400/10 transition-all">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}