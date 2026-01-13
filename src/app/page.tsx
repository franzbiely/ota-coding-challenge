'use client'

import { useAnalytics } from '@/lib/hooks/use-analytics'
import { StatsCard } from '@/components/dashboard/stats-card'
import { EngagementChart } from '@/components/dashboard/engagement-chart'
import { PostsTable } from '@/components/dashboard/posts-table'
import { PostDetailModal } from '@/components/dashboard/post-detail-modal'
import { AuthCheck } from '@/components/auth/auth-check'
import { Heart, MessageCircle, Share2, BarChart3, TrendingUp, Award } from 'lucide-react'

export default function Page() {
  return (
    <AuthCheck>
      <DashboardContent />
    </AuthCheck>
  )
}

function DashboardContent() {
  const { data: analytics, isLoading, error } = useAnalytics()

  if (error) {
    return (
      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Social Media Analytics</h1>
          <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-red-800 dark:text-red-200 font-medium">Error loading data</p>
            <p className="text-sm text-red-600 dark:text-red-400 mt-1">
              {error instanceof Error ? error.message : 'Failed to fetch analytics. Please check your authentication and try again.'}
            </p>
          </div>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="container mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Social Media Analytics</h1>
          <p className="text-muted-foreground mt-2">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Social Media Analytics</h1>
        <p className="text-muted-foreground mt-2">Track your social media performance and engagement</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Total Engagement"
          value={analytics?.totalEngagement.toLocaleString() || '0'}
          change={analytics?.engagementChange}
          icon={TrendingUp}
        />
        <StatsCard
          title="Total Posts"
          value={analytics?.totalPosts || 0}
          icon={BarChart3}
        />
        <StatsCard
          title="Average Engagement Rate"
          value={`${analytics?.avgEngagementRate || 0}%`}
          icon={TrendingUp}
          description="Across all posts"
        />
        {analytics?.topPost && (
          <StatsCard
            title="Top Performing Post"
            value={analytics.topPost.engagement.toLocaleString()}
            icon={Award}
            description={analytics.topPost.platform}
          />
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard
          title="Total Likes"
          value={analytics?.totalLikes.toLocaleString() || '0'}
          icon={Heart}
        />
        <StatsCard
          title="Comments"
          value={analytics?.totalComments.toLocaleString() || '0'}
          icon={MessageCircle}
        />
        <StatsCard
          title="Shares"
          value={analytics?.totalShares.toLocaleString() || '0'}
          icon={Share2}
        />
      </div>

      <EngagementChart />

      <PostsTable />

      <PostDetailModal />
    </div>
  )
}
