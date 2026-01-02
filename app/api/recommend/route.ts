import { NextRequest, NextResponse } from 'next/server'
import { UserData, Recommendation } from '@/types'

const destinations = [
  {
    id: '1',
    destination: 'Bali',
    country: 'Indonesia',
    description: 'A tropical paradise known for its beautiful beaches, lush rice terraces, ancient temples, and vibrant culture. Perfect for both relaxation and adventure.',
    climate: 'warm',
    estimatedCost: '$1,500 - $3,000',
    highlights: [
      'Stunning beaches and surf spots',
      'Ancient temples like Tanah Lot',
      'Ubud rice terraces',
      'Traditional Balinese culture'
    ],
    activities: [
      'Surfing and water sports',
      'Temple visits',
      'Yoga and wellness retreats',
      'Traditional dance performances'
    ],
    bestTimeToVisit: 'April to October (dry season)',
    imageUrl: '/bali.jpg',
    tags: ['beaches', 'culture', 'nature', 'relaxation', 'adventure', 'food']
  },
  {
    id: '2',
    destination: 'Paris',
    country: 'France',
    description: 'The City of Light offers world-class museums, iconic architecture, exquisite cuisine, and romantic ambiance. A must-visit for culture and history lovers.',
    climate: 'temperate',
    estimatedCost: '$2,500 - $5,000',
    highlights: [
      'Eiffel Tower and Louvre Museum',
      'Notre-Dame Cathedral',
      'Champs-Élysées shopping',
      'Seine River cruises'
    ],
    activities: [
      'Museum visits',
      'Fine dining experiences',
      'Architecture tours',
      'Wine tasting'
    ],
    bestTimeToVisit: 'April to June and September to November',
    imageUrl: '/paris.jpg',
    tags: ['cities', 'culture', 'history', 'museums', 'architecture', 'food', 'shopping']
  },
  {
    id: '3',
    destination: 'Queenstown',
    country: 'New Zealand',
    description: 'Adventure capital of the world nestled in the stunning Southern Alps. Offers breathtaking landscapes and adrenaline-pumping activities.',
    climate: 'temperate',
    estimatedCost: '$2,000 - $4,000',
    highlights: [
      'Bungee jumping birthplace',
      'Milford Sound fjord',
      'Lake Wakatipu',
      'The Remarkables mountain range'
    ],
    activities: [
      'Bungee jumping and skydiving',
      'Hiking and trekking',
      'Jet boating',
      'Wine tours'
    ],
    bestTimeToVisit: 'December to February (summer) or June to August (skiing)',
    imageUrl: '/queenstown.jpg',
    tags: ['adventure', 'nature', 'mountains', 'hiking', 'water sports']
  },
  {
    id: '4',
    destination: 'Santorini',
    country: 'Greece',
    description: 'Iconic Greek island famous for white-washed buildings, blue-domed churches, stunning sunsets, and crystal-clear waters.',
    climate: 'warm',
    estimatedCost: '$2,000 - $4,500',
    highlights: [
      'Oia sunset views',
      'Volcanic beaches',
      'Ancient Akrotiri ruins',
      'Traditional Greek villages'
    ],
    activities: [
      'Beach relaxation',
      'Wine tasting',
      'Sailing and cruises',
      'Photography tours'
    ],
    bestTimeToVisit: 'April to November',
    imageUrl: '/santorini.jpg',
    tags: ['beaches', 'relaxation', 'culture', 'history', 'food']
  },
  {
    id: '5',
    destination: 'Tokyo',
    country: 'Japan',
    description: 'A mesmerizing blend of ultra-modern technology and traditional culture. Experience cutting-edge innovation alongside ancient temples.',
    climate: 'temperate',
    estimatedCost: '$2,500 - $5,000',
    highlights: [
      'Shibuya and Shinjuku districts',
      'Ancient temples and shrines',
      'World-class sushi',
      'Cherry blossoms in spring'
    ],
    activities: [
      'Shopping and nightlife',
      'Temple visits',
      'Food tours',
      'Tech exhibitions'
    ],
    bestTimeToVisit: 'March to May and September to November',
    imageUrl: '/tokyo.jpg',
    tags: ['cities', 'culture', 'food', 'shopping', 'nightlife', 'history']
  },
  {
    id: '6',
    destination: 'Swiss Alps',
    country: 'Switzerland',
    description: 'Majestic mountain scenery with charming villages, world-class skiing, and pristine nature. Perfect for winter sports and summer hiking.',
    climate: 'cold',
    estimatedCost: '$3,000 - $6,000',
    highlights: [
      'Matterhorn peak',
      'Jungfraujoch - Top of Europe',
      'Scenic train routes',
      'Traditional Alpine villages'
    ],
    activities: [
      'Skiing and snowboarding',
      'Hiking and mountaineering',
      'Scenic train rides',
      'Fondue dining'
    ],
    bestTimeToVisit: 'December to March (skiing) or June to September (hiking)',
    imageUrl: '/swiss-alps.jpg',
    tags: ['mountains', 'nature', 'adventure', 'hiking', 'relaxation']
  },
  {
    id: '7',
    destination: 'Maasai Mara',
    country: 'Kenya',
    description: 'One of Africa\'s greatest wildlife reserves. Experience the spectacular Great Migration and Big Five safaris.',
    climate: 'warm',
    estimatedCost: '$3,000 - $7,000',
    highlights: [
      'Great Migration',
      'Big Five safaris',
      'Maasai cultural experiences',
      'Hot air balloon safaris'
    ],
    activities: [
      'Wildlife safaris',
      'Photography tours',
      'Cultural village visits',
      'Bush walks'
    ],
    bestTimeToVisit: 'July to October (migration season)',
    imageUrl: '/maasai-mara.jpg',
    tags: ['wildlife', 'nature', 'adventure', 'culture']
  },
  {
    id: '8',
    destination: 'Maldives',
    country: 'Maldives',
    description: 'Tropical paradise of luxury overwater bungalows, pristine white sand beaches, and vibrant coral reefs. Ultimate relaxation destination.',
    climate: 'warm',
    estimatedCost: '$3,500 - $8,000',
    highlights: [
      'Overwater villas',
      'Crystal-clear lagoons',
      'World-class diving',
      'Private island resorts'
    ],
    activities: [
      'Snorkeling and diving',
      'Spa treatments',
      'Water sports',
      'Sunset cruises'
    ],
    bestTimeToVisit: 'November to April',
    imageUrl: '/maldives.jpg',
    tags: ['beaches', 'relaxation', 'water sports', 'nature']
  },
  {
    id: '9',
    destination: 'Rome',
    country: 'Italy',
    description: 'The Eternal City is an open-air museum with ancient ruins, Renaissance art, world-famous cuisine, and vibrant street life.',
    climate: 'temperate',
    estimatedCost: '$2,000 - $4,000',
    highlights: [
      'Colosseum and Roman Forum',
      'Vatican City and Sistine Chapel',
      'Trevi Fountain',
      'Authentic Italian cuisine'
    ],
    activities: [
      'Historical site tours',
      'Food and wine tasting',
      'Museum visits',
      'Street photography'
    ],
    bestTimeToVisit: 'April to June and September to October',
    imageUrl: '/rome.jpg',
    tags: ['cities', 'history', 'culture', 'museums', 'architecture', 'food']
  },
  {
    id: '10',
    destination: 'Banff',
    country: 'Canada',
    description: 'Stunning Canadian Rockies destination with turquoise lakes, majestic peaks, and abundant wildlife. Year-round outdoor paradise.',
    climate: 'cold',
    estimatedCost: '$2,000 - $4,500',
    highlights: [
      'Lake Louise',
      'Moraine Lake',
      'Hot springs',
      'Wildlife viewing'
    ],
    activities: [
      'Hiking and camping',
      'Skiing and snowboarding',
      'Wildlife tours',
      'Photography'
    ],
    bestTimeToVisit: 'June to September or December to March',
    imageUrl: '/banff.jpg',
    tags: ['mountains', 'nature', 'wildlife', 'hiking', 'adventure']
  }
]

function calculateMatchScore(userData: UserData, destination: any): number {
  let score = 50

  // Climate match
  if (userData.climate === destination.climate || userData.climate === 'any') {
    score += 15
  }

  // Travel style match
  const matchingStyles = userData.travelStyle.filter(style =>
    destination.tags.includes(style)
  )
  score += matchingStyles.length * 5

  // Interests match
  const matchingInterests = userData.interests.filter(interest =>
    destination.tags.includes(interest)
  )
  score += matchingInterests.length * 5

  // Budget match
  const costMap: { [key: string]: string[] } = {
    'budget': ['$1,500', '$2,000'],
    'medium': ['$2,000', '$2,500', '$3,000', '$3,500'],
    'luxury': ['$3,500', '$4,000', '$5,000', '$6,000', '$7,000', '$8,000']
  }

  const budgetRange = costMap[userData.budget] || []
  const destinationCost = destination.estimatedCost.split(' - ')[0]
  if (budgetRange.some(cost => destinationCost.includes(cost))) {
    score += 10
  }

  return Math.min(score, 98)
}

export async function POST(request: NextRequest) {
  try {
    const userData: UserData = await request.json()

    // Calculate match scores for all destinations
    const scoredDestinations = destinations.map(dest => ({
      ...dest,
      matchScore: calculateMatchScore(userData, dest)
    }))

    // Sort by match score and take top 5
    const topDestinations = scoredDestinations
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 5)

    // Format recommendations
    const recommendations: Recommendation[] = topDestinations.map(dest => ({
      id: dest.id,
      destination: dest.destination,
      country: dest.country,
      description: dest.description,
      bestFor: dest.tags.slice(0, 4).map(tag =>
        tag.charAt(0).toUpperCase() + tag.slice(1)
      ),
      estimatedCost: dest.estimatedCost,
      climate: dest.climate.charAt(0).toUpperCase() + dest.climate.slice(1),
      highlights: dest.highlights,
      activities: dest.activities,
      bestTimeToVisit: dest.bestTimeToVisit,
      imageUrl: dest.imageUrl,
      matchScore: dest.matchScore
    }))

    return NextResponse.json({ recommendations })
  } catch (error) {
    console.error('Error processing recommendations:', error)
    return NextResponse.json(
      { error: 'Failed to process recommendations' },
      { status: 500 }
    )
  }
}
