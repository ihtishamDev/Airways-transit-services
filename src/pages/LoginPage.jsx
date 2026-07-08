import { useState } from 'react'
import { Inp, PrimaryBtn, OutlineBtn } from '../components/UI'
import { login, register, setSession } from '../api'

export default function LoginPage({ onLogin,
    onBack,
    onForgotPassword }) {
  const [mode, setMode]       = useState('login') // 'login' | 'register'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = mode === 'login'
        ? await login(username, password)
        : await register(username, password, fullName)
      setSession(data.access_token, data.user)
      onLogin(data.user)
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center page-bg px-4">
      <div className="w-full max-w-md">
        {onBack && (
          <button onClick={onBack}
            className="flex items-center gap-2 mb-4 text-sm font-bold text-slate-500 hover:text-amber-600 transition-all anim-fade-up">
            ← Back to Home
          </button>
        )}
        <div className="rounded-3xl p-8 mb-6 text-center anim-fade-up"
          style={{ background: 'linear-gradient(135deg,#0d1b3e 0%,#1a2f5a 50%,#1e3a8a 100%)', boxShadow: '0 8px 32px rgba(13,27,62,0.3)' }}>
          <div className="w-14 h-14 rounded-xl overflow-hidden bg-white flex items-center justify-center mx-auto mb-3 shadow-lg"
            style={{ boxShadow: '0 0 0 2px rgba(245,158,11,0.5)' }}>
            <img src="/logo.png" alt="ATS Logo" className="w-12 h-12 object-contain"
              onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }} />
            <div className="hidden w-12 h-12 items-center justify-center text-sm font-black text-blue-900">ATS</div>
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">Airways Transit Services</h1>
          <p className="text-blue-300 text-sm mt-1">Challan Management System</p>
        </div>

        <form onSubmit={handleSubmit} className="form-card p-6 anim-fade-up" style={{ animationDelay: '60ms' }}>
          <div className="flex items-center gap-2 mb-5">
            <button type="button" onClick={() => { setMode('login'); setError('') }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold border-2 transition-all ${
                mode === 'login'
                  ? 'text-white border-amber-500'
                  : 'border-slate-200 text-slate-500'}`}
              style={mode === 'login' ? { background: 'linear-gradient(135deg,#f59e0b,#d97706)' } : {}}>
              Login
            </button>
            <button type="button" onClick={() => { setMode('register'); setError('') }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold border-2 transition-all ${
                mode === 'register'
                  ? 'text-white border-amber-500'
                  : 'border-slate-200 text-slate-500'}`}
              style={mode === 'register' ? { background: 'linear-gradient(135deg,#f59e0b,#d97706)' } : {}}>
              Register Admin
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {mode === 'register' && (
              <Inp label="Full Name" value={fullName} placeholder="Your full name"
                onChange={e => setFullName(e.target.value)} required />
            )}
            <Inp label="Username" value={username} placeholder="Enter username"
              onChange={e => setUsername(e.target.value)} required />
            <Inp label="Password" type="password" value={password} placeholder="Enter password"
              onChange={e => setPassword(e.target.value)} required />
            <div className="flex justify-end mt-2">
  <button
    type="button"
    onClick={onForgotPassword}
    className="text-sm font-semibold text-amber-600 hover:text-amber-700"
  >
    Forgot Password?
  </button>
</div>
            {error && (
              <div className="px-4 py-3 rounded-xl text-sm font-semibold text-red-700 bg-red-50 border-2 border-red-200">
                {error}
              </div>
            )}

            <PrimaryBtn className="justify-center mt-2" onClick={handleSubmit}>
              {loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create Admin Account'}
            </PrimaryBtn>
          </div>

          {mode === 'register' && (
            <p className="text-xs text-slate-400 mt-4 text-center">
              Registration is only available for the first admin account.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
