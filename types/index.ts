export interface UserData {
  name: string
  email: string
  age: number
  budget: string
  travelStyle: string[]
  interests: string[]
  climate: string
  duration: string
  travelPeriod: string
  groupSize: number
  accommodation: string
}

export interface Recommendation {
  id: string
  destination: string
  country: string
  description: string
  bestFor: string[]
  estimatedCost: string
  climate: string
  highlights: string[]
  activities: string[]
  bestTimeToVisit: string
  imageUrl: string
  matchScore: number
}
