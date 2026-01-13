import { useQuery } from '@tanstack/react-query'

export interface AnalyticsMetrics {
  totalEngagement: number
  totalLikes: number
  totalComments: number
  totalShares: number
  totalPosts: number
  avgEngagementRate: number
  topPost: {
    id: string
    caption: string | null
    engagement: number
    platform: string
  } | null
  engagementChange: number
}

export function useAnalytics() {
  return useQuery({
    queryKey: ['analytics', 'summary'],
    queryFn: async () => {
      const response = await fetch('/api/analytics/summary')
      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Unknown error' }))
        throw new Error(error.error || `Failed to fetch analytics: ${response.status}`)
      }
      return response.json() as Promise<AnalyticsMetrics>
    },
    retry: false,
  })
}

export function useEngagementChart() {
  return useQuery({
    queryKey: ['engagement-chart'],
    queryFn: async () => {
      const response = await fetch('/api/metrics/daily?days=30')
      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Unknown error' }))
        throw new Error(error.error || `Failed to fetch engagement data: ${response.status}`)
      }
      const data = await response.json()
      return data.map((item: any) => ({
        date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        engagement: item.engagement,
        likes: item.likes,
        comments: item.comments,
        shares: item.shares,
      }))
    },
    retry: false,
  })
}
