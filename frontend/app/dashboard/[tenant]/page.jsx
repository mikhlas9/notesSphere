'use client'
import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { getUserData, isAuthenticated, logout } from '../../../lib/auth'
import Dashboard from '../../../components/Dashboard'

export default function TenantDashboard() {
  const [user, setUser] = useState(null)
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const params = useParams()
  const { tenant } = params

  useEffect(() => {
    setMounted(true)
    
    if (!isAuthenticated()) {
      router.push('/login')
      return
    }

    const userData = getUserData()
    
    if (!userData) {
      logout()
      return
    }

    if (userData.tenantId !== tenant) {
      console.error('Tenant mismatch:', userData.tenantId, 'vs', tenant)
      logout()
      return
    }

    setUser(userData)
    setLoading(false)
  }, [tenant, router])

  if (!mounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-lg text-slate-900">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-lg text-red-600">Authentication required</div>
      </div>
    )
  }

  return <Dashboard user={user} />
}