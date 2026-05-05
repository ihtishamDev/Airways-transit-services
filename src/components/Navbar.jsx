import { Icons, PrimaryBtn } from './UI'

export default function Navbar({ onNew, showBack, onBack, title }) {
  return (
    <header className="sticky top-0 z-50 no-print shadow-lg"
      style={{ background: 'linear-gradient(135deg, #060d1f 0%, #0d1b3e 50%, #1a2f5a 100%)' }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        <div className="flex items-center gap-4">
          {showBack && (
            <button onClick={onBack}
              className="w-9 h-9 rounded-xl border border-blue-700 flex items-center justify-center
                         text-blue-300 hover:border-orange-400 hover:text-orange-400 hover:bg-orange-400/10 transition-all">
              <Icons.Back />
            </button>
          )}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
              style={{ background: 'linear-gradient(135deg, #f97316, #ea580c)' }}>
              <Icons.Package />
            </div>
            <div>
              <div className="font-extrabold text-white text-sm leading-tight tracking-tight">
                Airways Transit Services
              </div>
              <div className="text-xs text-blue-300 leading-tight">
                {title || 'Challan Management System'}
              </div>
            </div>
          </div>
        </div>

        {onNew && (
          <button onClick={onNew}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white
                       transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #f97316, #ea580c)',
              boxShadow: '0 4px 14px rgba(249,115,22,0.4)'
            }}>
            <Icons.Plus />
            New Form
          </button>
        )}
      </div>
    </header>
  )
}