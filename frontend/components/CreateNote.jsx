'use client'
import { useState } from 'react'
import { api } from '../lib/api'
import { PLANS, ROLES } from '../lib/constants'

export default function CreateNote({ onNoteCreated, user, tenant }) {
  const [formData, setFormData] = useState({ title: '', content: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setShowUpgradePrompt(false)

    try {
      await api.createNote(formData)
      setFormData({ title: '', content: '' })
      onNoteCreated()
    } catch (err) {
      setError(err.message)
      if (err.message.includes('Free plan limit') || err.message.includes('upgradeRequired')) {
        setShowUpgradePrompt(true)
      }
    } finally {
      setLoading(false)
    }
  }

  const handleUpgrade = async () => {
    try {
      await api.upgradeTenant(user.tenantId)
      setShowUpgradePrompt(false)
      setError('')
      onNoteCreated()
      alert('Successfully upgraded to Pro! You can now create unlimited notes.')
    } catch (err) {
      setError('Failed to upgrade: ' + err.message)
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-slate-900">Create New Note</h2>
        {tenant && tenant.plan === PLANS.FREE && (
          <div className="text-sm text-yellow-700 bg-yellow-50 px-3 py-1 rounded-lg">
            Free Plan: Limited to 3 notes
          </div>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className={`px-4 py-3 rounded-lg border ${
            showUpgradePrompt 
              ? 'bg-orange-50 border-orange-200 text-orange-700'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}>
            {error}
            {showUpgradePrompt && user.role === ROLES.ADMIN && (
              <div className="mt-2">
                <button
                  type="button"
                  onClick={handleUpgrade}
                  className="px-4 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 cursor-pointer transition-colors duration-200"
                >
                  Upgrade to Pro Now
                </button>
              </div>
            )}
            {showUpgradePrompt && user.role !== ROLES.ADMIN && (
              <div className="mt-2 text-sm">
                Contact your admin to upgrade to Pro for unlimited notes.
              </div>
            )}
          </div>
        )}

        <div>
          <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-1">
            Title
          </label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="block w-full px-3 py-2 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
            placeholder="Enter note title"
          />
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-medium text-slate-700 mb-1">
            Content
          </label>
          <textarea
            id="content"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            className="block w-full px-3 py-2 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent min-h-[120px]"
            placeholder="Write your note content..."
            required
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors duration-200"
          >
            {loading ? 'Creating...' : 'Create Note'}
          </button>
        </div>
      </form>
    </div>
  )
}
