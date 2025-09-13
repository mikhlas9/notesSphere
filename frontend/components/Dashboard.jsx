'use client'
import { useState, useEffect } from 'react'
import { logout } from '../lib/auth'
import { ROLES, PLANS } from '../lib/constants'
import { api } from '../lib/api'
import NotesList from './NotesList'
import CreateNote from './CreateNote'
import InviteUser from './InviteUser'

export default function Dashboard({ user }) {
  const [activeTab, setActiveTab] = useState('notes')
  const [refreshNotes, setRefreshNotes] = useState(0)
  const [tenant, setTenant] = useState(null)
  const [loading, setLoading] = useState(true)
  const [upgradeLoading, setUpgradeLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (user && user.tenantId) {
      fetchTenantData()
    }
  }, [user?.tenantId])

  const fetchTenantData = async () => {
    if (!user || !user.tenantId) {
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const tenantData = await api.getTenant(user.tenantId)
      setTenant(tenantData)
    } catch (err) {
      setError('Failed to load tenant data: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleNoteAction = () => {
    setRefreshNotes(prev => prev + 1)
    if (user && user.tenantId) {
      fetchTenantData()
    }
  }

  const handleUpgrade = async () => {
    if (!user || user.role !== ROLES.ADMIN) {
      alert('Only admins can upgrade the tenant plan.')
      return
    }

    if (!confirm('Upgrade to Pro plan? This will enable unlimited notes for your tenant.')) {
      return
    }

    try {
      setUpgradeLoading(true)
      setError('')
      await api.upgradeTenant(user.tenantId)
      await fetchTenantData()
      alert('Successfully upgraded to Pro! You now have unlimited notes.')
    } catch (err) {
      setError('Failed to upgrade: ' + err.message)
      alert('Upgrade failed: ' + err.message)
    } finally {
      setUpgradeLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-lg text-slate-900">Loading user data...</div>
      </div>
    )
  }

  const tabs = [
    { id: 'notes', label: 'Notes', icon: '📝' },
    ...(user.role === ROLES.ADMIN ? [
      { id: 'invite', label: 'Invite Users', icon: '👥' },
      { id: 'settings', label: 'Settings', icon: '⚙️' }
    ] : [])
  ]

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center h-16">
      {/* Left section - Logo and brand */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        <div className="inline-flex items-center justify-center w-8 h-8 bg-slate-800 rounded-lg">
          <span className="text-sm text-white">📝</span>
        </div>
        <h1 className="text-lg sm:text-xl font-semibold text-slate-900">NotesSphere</h1>
        
        {/* Desktop tenant info */}
        <div className="hidden lg:flex items-center space-x-2 text-sm text-slate-600">
          <span className="capitalize font-medium">{user.tenantId}</span>
          <span>•</span>
          <span className="capitalize bg-slate-100 text-slate-700 px-2 py-1 rounded">
            {user.role}
          </span>
          {tenant && (
            <>
              <span>•</span>
              <span className={`capitalize px-2 py-1 rounded text-xs font-medium ${
                tenant.plan === PLANS.PRO 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {tenant.plan} Plan
              </span>
            </>
          )}
        </div>
      </div>
      
      {/* Right section - User info and actions */}
      <div className="flex items-center space-x-2 sm:space-x-4">
        {/* Mobile user email (shortened on very small screens) */}
        <span className="text-xs sm:text-sm text-slate-600 max-w-[120px] sm:max-w-none truncate">
          {user.email}
        </span>
       <button
  onClick={logout}
  className="text-xs sm:text-sm text-slate-500 bg-white px-3 py-1 rounded 
             hover:bg-red-500 hover:text-white cursor-pointer whitespace-nowrap 
             transition-colors duration-200"
>
  Sign out
</button>

      </div>
    </div>
    
    {/* Mobile tenant info row */}
    <div className="lg:hidden flex items-center justify-between pb-3 border-b border-gray-100">
      <div className="flex items-center space-x-2 text-xs text-slate-600">
        <span className="capitalize bg-slate-100 text-slate-700 px-2 py-1 rounded">
          {user.role}
        </span>
        <span className="capitalize font-medium text-slate-500">
          {user.tenantId}
        </span>
      </div>
      
      {tenant && (
        <span className={`capitalize px-2 py-1 rounded text-xs font-medium ${
          tenant.plan === PLANS.PRO 
            ? 'bg-green-100 text-green-700' 
            : 'bg-yellow-100 text-yellow-700'
        }`}>
          {tenant.plan} Plan
        </span>
      )}
    </div>
  </div>
</header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Banner */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
            <button 
              onClick={() => setError('')}
              className="ml-2 text-red-500 hover:text-red-700 cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

        {/* Tabs Navigation */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm cursor-pointer ${
                    activeTab === tab.id
                      ? 'border-slate-800 text-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-gray-300'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'notes' && (
            <div className="space-y-6">
              <CreateNote onNoteCreated={handleNoteAction} user={user} tenant={tenant} />
              <NotesList refresh={refreshNotes} onNoteAction={handleNoteAction} user={user} />
            </div>
          )}

          {activeTab === 'invite' && user.role === ROLES.ADMIN && (
            <InviteUser user={user} />
          )}

          {activeTab === 'settings' && user.role === ROLES.ADMIN && (
            <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Tenant Settings</h2>
              
              {loading ? (
                <div className="animate-pulse space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                </div>
              ) : tenant ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Tenant ID
                    </label>
                    <input
                      type="text"
                      value={tenant._id}
                      disabled
                      className="block w-full px-3 py-2 border border-gray-200 rounded-lg shadow-sm bg-gray-50 text-slate-600"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Tenant Name
                    </label>
                    <input
                      type="text"
                      value={tenant.name}
                      disabled
                      className="block w-full px-3 py-2 border border-gray-200 rounded-lg shadow-sm bg-gray-50 text-slate-600"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Current Plan
                    </label>
                    <div className="flex items-center space-x-4">
                      <span className={`capitalize font-medium px-3 py-2 rounded-lg ${
                        tenant.plan === PLANS.PRO 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {tenant.plan} Plan
                      </span>
                      
                      {tenant.plan === PLANS.FREE && (
                        <button 
                          onClick={handleUpgrade}
                          disabled={upgradeLoading}
                          className="px-6 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors duration-200"
                        >
                          {upgradeLoading ? 'Upgrading...' : 'Upgrade to Pro'}
                        </button>
                      )}
                      
                      {tenant.plan === PLANS.PRO && (
                        <span className="text-sm text-green-600 font-medium">
                          ✓ Pro features unlocked
                        </span>
                      )}
                    </div>
                    
                    <div className="mt-3 text-sm text-slate-600">
                      {tenant.plan === PLANS.FREE ? (
                        <div>
                          <p>• Limited to 3 notes maximum</p>
                          <p>• Basic features included</p>
                          <p className="text-slate-800 font-medium mt-1">
                            Upgrade to Pro for unlimited notes!
                          </p>
                        </div>
                      ) : (
                        <div>
                          <p>• Unlimited notes</p>
                          <p>• All premium features included</p>
                          <p>• Priority support</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-red-600">Failed to load tenant settings</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
