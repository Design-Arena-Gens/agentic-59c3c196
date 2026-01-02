'use client'

import { useState } from 'react'
import { UserDataForm } from '@/components/UserDataForm'
import { RecommendationsDisplay } from '@/components/RecommendationsDisplay'
import { UserData, Recommendation } from '@/types'

export default function Home() {
  const [step, setStep] = useState<'form' | 'recommendations'>('form')
  const [userData, setUserData] = useState<UserData | null>(null)
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (data: UserData) => {
    setLoading(true)
    setUserData(data)

    try {
      const response = await fetch('/api/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()
      setRecommendations(result.recommendations)
      setStep('recommendations')
    } catch (error) {
      console.error('Error fetching recommendations:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setStep('form')
    setUserData(null)
    setRecommendations([])
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Vacation Booking Agent
          </h1>
          <p className="text-xl text-gray-600">
            Let our AI agent find your perfect vacation destination
          </p>
        </header>

        {step === 'form' && (
          <UserDataForm onSubmit={handleSubmit} loading={loading} />
        )}

        {step === 'recommendations' && (
          <RecommendationsDisplay
            recommendations={recommendations}
            userData={userData!}
            onReset={handleReset}
          />
        )}
      </div>
    </main>
  )
}
