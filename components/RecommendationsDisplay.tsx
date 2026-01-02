'use client'

import { Recommendation, UserData } from '@/types'

interface RecommendationsDisplayProps {
  recommendations: Recommendation[]
  userData: UserData
  onReset: () => void
}

export function RecommendationsDisplay({ recommendations, userData, onReset }: RecommendationsDisplayProps) {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Perfect Destinations for {userData.name}
            </h2>
            <p className="text-gray-600 mt-2">
              Based on your preferences, here are the best vacation spots for you
            </p>
          </div>
          <button
            onClick={onReset}
            className="px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-colors"
          >
            Start Over
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4 text-sm bg-blue-50 p-4 rounded-lg">
          <div>
            <span className="font-semibold text-gray-700">Budget:</span>
            <span className="ml-2 text-gray-600">{userData.budget}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Duration:</span>
            <span className="ml-2 text-gray-600">{userData.duration} days</span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Group Size:</span>
            <span className="ml-2 text-gray-600">{userData.groupSize} people</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {recommendations.map((rec, index) => (
          <div
            key={rec.id}
            className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow"
          >
            <div className="md:flex">
              <div className="md:w-1/3 bg-gradient-to-br from-blue-400 to-green-400 p-8 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="text-6xl font-bold mb-2">#{index + 1}</div>
                  <div className="text-2xl font-semibold">{rec.destination}</div>
                  <div className="text-lg opacity-90">{rec.country}</div>
                  <div className="mt-4 inline-block px-4 py-2 bg-white bg-opacity-20 rounded-full">
                    Match: {rec.matchScore}%
                  </div>
                </div>
              </div>

              <div className="md:w-2/3 p-8">
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {rec.destination}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{rec.description}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="mr-2">🎯</span> Best For
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {rec.bestFor.map((item, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="mr-2">💰</span> Estimated Cost
                    </h4>
                    <p className="text-gray-700">{rec.estimatedCost}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Climate: {rec.climate}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="mr-2">✨</span> Highlights
                    </h4>
                    <ul className="space-y-1">
                      {rec.highlights.map((highlight, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start">
                          <span className="mr-2">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="mr-2">🎨</span> Activities
                    </h4>
                    <ul className="space-y-1">
                      {rec.activities.map((activity, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-start">
                          <span className="mr-2">•</span>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-600">
                    <span className="font-semibold">Best Time to Visit:</span> {rec.bestTimeToVisit}
                  </p>
                </div>

                <div className="mt-6">
                  <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-green-700 transition-all shadow-lg">
                    Book This Destination
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={onReset}
          className="px-8 py-4 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-800 transition-colors shadow-lg"
        >
          Try Different Preferences
        </button>
      </div>
    </div>
  )
}
