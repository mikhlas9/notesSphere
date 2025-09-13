'use client'
import { useState } from 'react'
import { api } from '../lib/api'
import { ROLES } from '../lib/constants'

export default function InviteUser({ user }) {
  const [formData, setFormData] = useState({ email: '', role: ROLES.MEMBER })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const result = await api.sendInvitation(formData)
      setSuccess(`Invitation sent successfully! Share this link: ${window.location.origin}${result.invitationLink}`)
      setFormData({ email: '', role: ROLES.MEMBER })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Invite New User</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
              {success}
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="block w-full px-3 py-2 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
              placeholder="Enter user's email"
              required
            />
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium text-slate-700 mb-1">
              Role
            </label>
            <select
              id="role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="block w-full px-3 py-2 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent cursor-pointer"
            >
              <option value={ROLES.MEMBER}>Member</option>
              <option value={ROLES.ADMIN}>Admin</option>
            </select>
            <p className="text-sm text-slate-500 mt-1">
              Members can create and manage notes. Admins can also invite users and upgrade plans.
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-colors duration-200"
            >
              {loading ? 'Sending...' : 'Send Invitation'}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <h3 className="text-lg font-medium text-slate-900 mb-4">How Invitations Work</h3>
        <div className="space-y-2 text-sm text-slate-600">
          <p>1. Enter the email address of the person you want to invite</p>
          <p>2. Select their role (Member or Admin)</p>
          <p>3. Share the invitation link with them</p>
          <p>4. They can use the link to create their account and join your tenant</p>
        </div>
      </div>
    </div>
  )
}