'use client'

import { useState } from 'react'
import { UserSchema } from '@/lib/user.schema'

export default function Page() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setLoading(true)

    const formData = new FormData(e.currentTarget)

    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      age: formData.get('age'),
    }

    const parsed = UserSchema.safeParse(data)

    if (!parsed.success) {
      setError(parsed.error.issues[0].message)
      setLoading(false)
      return
    }

    try {
      const res = await fetch('http://localhost:3001/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })

      if (!res.ok) throw new Error('Request gagal')

      alert('User berhasil dikirim')
      e.currentTarget.reset()
    } catch {
      setError('Gagal kirim data ke server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center p-4">
      <form
        onSubmit={submit}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6"
      >
        {/* Header */}
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold text-slate-800">
            Create User
          </h1>
          <p className="text-sm text-slate-500">
            Masukkan data user dengan benar
          </p>
        </div>

        {/* Name */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">
            Nama
          </label>
          <input
            name="name"
            placeholder="Contoh: Budi Santoso"
            className="w-full rounded-lg border text-slate-900 border-slate-300 px-4 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500
              focus:border-blue-500 transition"
          />
        </div>

        {/* Email */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            name="email" 
            type="email"
            placeholder="budi@mail.com"
            className="w-full rounded-lg border border-slate-300 text-slate-900 px-4 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500
              focus:border-blue-500 transition"
          />
        </div>

        {/* Age */}
        <div className="space-y-1">
          <label className="text-sm font-medium text-slate-700">
            Umur
          </label>
          <input
            name="age"
            type="number"
            placeholder="Minimal 18"
            className="w-full rounded-lg border text-slate-900 border-slate-300 px-4 py-2
              focus:outline-none focus:ring-2 focus:ring-blue-500
              focus:border-blue-500 transition"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2 text-sm text-red-600">
            ⚠️ {error}
          </div>
        )}

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 text-white py-2.5 font-medium
            hover:bg-blue-700 transition
            disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Mengirim...' : 'Submit'}
        </button>
      </form>
    </div>
  )
}