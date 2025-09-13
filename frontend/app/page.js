'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getUserData, isAuthenticated } from '../lib/auth'

export default function HomePage() {
  const [user, setUser] = useState(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (isAuthenticated()) {
      setUser(getUserData())
    }
  }, [])

  if (!mounted) return null

  if (user) {
    return (
      <div className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-800 rounded-lg mb-6">
                <span className="text-xl text-white">📝</span>
              </div>
              <h1 className="text-3xl font-semibold text-slate-900 mb-4">
                NotesSphere
              </h1>
            </div>
            
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm max-w-md mx-auto">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">✓</span>
              </div>
              <h2 className="text-xl font-semibold text-slate-900 mb-2">
                Welcome back, {user.email.split('@')[0]}
              </h2>
              <p className="text-slate-600 mb-6">Continue where you left off</p>
              <Link 
                href={`/dashboard/${user.tenantId}`}
                className="inline-flex items-center px-6 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-colors duration-200"
              >
                Go to Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-16">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-slate-800 rounded-lg mb-6">
              <span className="text-xl text-white">📝</span>
            </div>
            
            <h1 className="text-4xl font-semibold text-slate-900 mb-4">
              NotesSphere
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
              Transform your thoughts into organized brilliance. Collaborate seamlessly, 
              stay secure, and never lose an idea again.
            </p>
            
            <Link 
              href="/login" 
              className="inline-flex items-center px-6 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-colors duration-200"
            >
              Login In
            </Link>
          </div>

          {/* Features Grid */}
          
<div className="grid md:grid-cols-3 gap-6 mb-12">
  <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm text-center">
    <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center mx-auto mb-4">
      <span className="text-2xl text-white">🔒</span>
      {/* If you want Lucide: <Lock className="w-6 h-6 text-white" /> */}
    </div>
    <h3 className="text-lg font-semibold text-slate-900 mb-2">Secure & Private</h3>
    <p className="text-slate-600 text-sm">
      Your data is completely isolated and protected with enterprise-grade security.
    </p>
  </div>

  <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm text-center">
    <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center mx-auto mb-4">
      <span className="text-2xl text-white">👥</span>
      {/* If you want Lucide: <Users className="w-6 h-6 text-white" /> */}
    </div>
    <h3 className="text-lg font-semibold text-slate-900 mb-2">Smart Collaboration</h3>
    <p className="text-slate-600 text-sm">
      Role-based access controls and real-time collaboration features.
    </p>
  </div>

  <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm text-center">
    <div className="w-14 h-14 bg-slate-700 rounded-xl flex items-center justify-center mx-auto mb-4">
      <span className="text-2xl text-white">🚀</span>
      {/* If you want Lucide: <Rocket className="w-6 h-6 text-white" /> */}
    </div>
    <h3 className="text-lg font-semibold text-slate-900 mb-2">Scale Effortlessly</h3>
    <p className="text-slate-600 text-sm">
      Start with our generous free tier and upgrade seamlessly as you grow.
    </p>
  </div>
</div>


          {/* CTA Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm max-w-md mx-auto">
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              Ready to get started?
            </h2>
            <p className="text-slate-600 mb-6">
              Join thousands of users who have transformed their productivity.
            </p>
            <Link 
              href="/login" 
              className="inline-flex items-center px-6 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 transition-colors duration-200"
            >
              Start Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}