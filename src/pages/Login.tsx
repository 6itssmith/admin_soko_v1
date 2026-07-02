import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Zap, Mail } from 'lucide-react'
import { useAdminStore } from '../store/adminStore'
import { MOCK_STAFF } from '../utils/mockData'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAdminStore()
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'email' | 'otp'>('email')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSend = async () => {
    if (!email.trim()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    setLoading(false)
    setStep('otp')
  }

  const handleVerify = async () => {
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))
    const staff = MOCK_STAFF.find(s => s.email === email) ?? MOCK_STAFF[0]
    login(staff)
    navigate('/admin', { replace: true })
  }

  return (
    <div className="min-h-screen bg-bg-primary flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-gold rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-gold/20">
            <Zap size={22} className="text-bg-primary" fill="currentColor" />
          </div>
          <h1 className="text-white text-xl font-semibold">Soko Transit Admin</h1>
          <p className="text-gray-400 text-sm mt-1">Staff access only</p>
        </div>

        <div className="bg-bg-card border border-white/5 rounded-2xl p-6">
          {step === 'email' ? (
            <>
              <label className="block text-gray-300 text-sm mb-2">Staff email</label>
              <div className="relative mb-4">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError('') }}
                  placeholder="you@sokotransit.com"
                  className="w-full pl-9 pr-4 py-3 bg-bg-elevated border border-white/10 rounded-xl text-white text-sm placeholder-gray-500 focus:outline-none focus:border-gold/50"
                />
              </div>
              {error && <p className="text-danger text-xs mb-3">{error}</p>}
              <button
                onClick={handleSend}
                disabled={loading || !email.trim()}
                className="w-full py-3 bg-gold hover:bg-gold-dark disabled:opacity-40 text-bg-primary font-bold rounded-xl text-sm transition-colors"
              >
                {loading ? 'Sending…' : 'Send OTP'}
              </button>
              <div className="relative my-4"><div className="h-px bg-white/10" /><span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-bg-card px-2 text-gray-500 text-xs">or</span></div>
              <button className="w-full py-3 bg-bg-elevated border border-white/10 rounded-xl text-sm text-white flex items-center justify-center gap-2 hover:bg-white/5 transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
                Continue with Google Workspace
              </button>
            </>
          ) : (
            <>
              <p className="text-gray-300 text-sm mb-1">Enter the 6-digit code sent to</p>
              <p className="text-white text-sm font-medium mb-5">{email}</p>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                className="w-full px-4 py-3 bg-bg-elevated border border-white/10 rounded-xl text-white text-center text-2xl font-mono tracking-widest placeholder-gray-600 focus:outline-none focus:border-gold/50 mb-4"
              />
              <button
                onClick={handleVerify}
                disabled={loading || otp.length < 6}
                className="w-full py-3 bg-gold hover:bg-gold-dark disabled:opacity-40 text-bg-primary font-bold rounded-xl text-sm transition-colors"
              >
                {loading ? 'Verifying…' : 'Sign in'}
              </button>
              <button onClick={() => setStep('email')} className="w-full text-center text-gray-400 text-xs mt-3 hover:text-white">← Back</button>
            </>
          )}
        </div>
        <p className="text-center text-gray-600 text-xs mt-6">Soko Transit Admin · Authorised staff only</p>
      </div>
    </div>
  )
}
