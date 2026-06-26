import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Logo } from '../../components/ui/Logo'
import { useApp } from '../../context/AppContext'

export function LoginPage() {
  const navigate = useNavigate()
  const { login, isLoggedIn } = useApp()
  const [email, setEmail] = useState('eleanor@example.com')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (isLoggedIn) navigate('/account', { replace: true })
  }, [isLoggedIn, navigate])

  if (isLoggedIn) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    login(email)
    navigate('/account')
  }

  return (
    <main className="flex min-h-[calc(100vh-84px)] items-center justify-center px-8 pt-32 pb-24">
      <div className="w-full max-w-md border border-neutral-100 bg-white p-12">
        <div className="mb-10 text-center">
          <Logo className="mx-auto mb-6 h-16 w-auto" />
          <h1 className="font-headline-md mb-2">Secure Access</h1>
          <p className="font-body-md text-[#4c4546]">Sign in to your Meldies account</p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="font-label-md mb-2 block text-[#7e7576]">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border-0 border-b border-neutral-300 bg-transparent py-3 focus:border-black focus:outline-none"
            />
          </div>
          <div>
            <label className="font-label-md mb-2 block text-[#7e7576]">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Any password for demo"
              className="w-full border-0 border-b border-neutral-300 bg-transparent py-3 focus:border-black focus:outline-none"
            />
          </div>
          <button type="submit" className="w-full bg-black py-4 font-label-lg text-white hover:bg-neutral-800">
            SIGN IN
          </button>
        </form>
        <p className="mt-8 text-center font-label-md text-[#848484]">
          Demo: use any email to sign in
        </p>
      </div>
    </main>
  )
}
