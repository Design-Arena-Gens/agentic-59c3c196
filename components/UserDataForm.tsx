'use client'

import { useState } from 'react'
import { UserData } from '@/types'

interface UserDataFormProps {
  onSubmit: (data: UserData) => void
  loading: boolean
}

export function UserDataForm({ onSubmit, loading }: UserDataFormProps) {
  const [formData, setFormData] = useState<UserData>({
    name: '',
    email: '',
    age: 25,
    budget: 'medium',
    travelStyle: [],
    interests: [],
    climate: 'warm',
    duration: '7-10',
    travelPeriod: 'summer',
    groupSize: 2,
    accommodation: 'hotel',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleCheckboxChange = (field: 'travelStyle' | 'interests', value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter(item => item !== value)
        : [...prev[field], value]
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Personal Information */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Personal Information</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Age *
            </label>
            <input
              type="number"
              required
              min="1"
              max="120"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Group Size
            </label>
            <input
              type="number"
              required
              min="1"
              max="20"
              value={formData.groupSize}
              onChange={(e) => setFormData({ ...formData, groupSize: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Travel Preferences */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Travel Preferences</h2>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Budget *
            </label>
            <select
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="budget">Budget ($-$$)</option>
              <option value="medium">Medium ($$$)</option>
              <option value="luxury">Luxury ($$$$)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration
            </label>
            <select
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="3-5">3-5 days</option>
              <option value="7-10">7-10 days</option>
              <option value="14+">14+ days</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred Climate
            </label>
            <select
              value={formData.climate}
              onChange={(e) => setFormData({ ...formData, climate: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="warm">Warm/Tropical</option>
              <option value="temperate">Temperate</option>
              <option value="cold">Cold/Winter</option>
              <option value="any">Any</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Travel Period
            </label>
            <select
              value={formData.travelPeriod}
              onChange={(e) => setFormData({ ...formData, travelPeriod: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="spring">Spring</option>
              <option value="summer">Summer</option>
              <option value="fall">Fall</option>
              <option value="winter">Winter</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Accommodation Type
            </label>
            <select
              value={formData.accommodation}
              onChange={(e) => setFormData({ ...formData, accommodation: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="hotel">Hotel</option>
              <option value="resort">Resort</option>
              <option value="hostel">Hostel</option>
              <option value="airbnb">Airbnb/Rental</option>
            </select>
          </div>
        </div>

        {/* Travel Style */}
        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Travel Style *</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['Adventure', 'Relaxation', 'Culture', 'Nature', 'Food', 'Nightlife', 'Shopping', 'History'].map((style) => (
              <label key={style} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.travelStyle.includes(style.toLowerCase())}
                  onChange={() => handleCheckboxChange('travelStyle', style.toLowerCase())}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{style}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="md:col-span-2">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Interests *</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['Beaches', 'Mountains', 'Cities', 'Wildlife', 'Museums', 'Architecture', 'Water Sports', 'Hiking'].map((interest) => (
              <label key={interest} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.interests.includes(interest.toLowerCase())}
                  onChange={() => handleCheckboxChange('interests', interest.toLowerCase())}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">{interest}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          type="submit"
          disabled={loading}
          className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg"
        >
          {loading ? 'Finding Your Perfect Destination...' : 'Get Recommendations'}
        </button>
      </div>
    </form>
  )
}
