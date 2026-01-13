import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createClient()
    
    // Verify authentication
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get all posts for the user
    const { data: posts, error: postsError } = await supabase
      .from('posts')
      .select('*')
      .eq('user_id', user.id)
      .order('posted_at', { ascending: false })

    if (postsError) {
      return NextResponse.json(
        { error: 'Failed to fetch posts' },
        { status: 500 }
      )
    }

    // Calculate metrics
    const totalPosts = posts?.length || 0
    const totalLikes = posts?.reduce((sum, post) => sum + (post.likes || 0), 0) || 0
    const totalComments = posts?.reduce((sum, post) => sum + (post.comments || 0), 0) || 0
    const totalShares = posts?.reduce((sum, post) => sum + (post.shares || 0), 0) || 0
    const totalEngagement = totalLikes + totalComments + totalShares

    // Calculate average engagement rate
    const avgEngagementRate = posts?.length > 0
      ? posts.reduce((sum, post) => sum + (parseFloat(post.engagement_rate) || 0), 0) / posts.length
      : 0

    // Find top performing post
    const topPost = posts?.reduce((top, post) => {
      const engagement = (post.likes || 0) + (post.comments || 0) + (post.shares || 0)
      const topEngagement = (top.likes || 0) + (top.comments || 0) + (top.shares || 0)
      return engagement > topEngagement ? post : top
    }, posts?.[0])

    // Calculate trend (compare last 7 days vs previous 7 days)
    const now = new Date()
    const last7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    const previous7Days = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000)

    const recentPosts = posts?.filter(post => 
      new Date(post.posted_at) >= last7Days
    ) || []
    
    const previousPosts = posts?.filter(post => {
      const postDate = new Date(post.posted_at)
      return postDate >= previous7Days && postDate < last7Days
    }) || []

    const recentEngagement = recentPosts.reduce((sum, post) => 
      sum + (post.likes || 0) + (post.comments || 0) + (post.shares || 0), 0
    )
    
    const previousEngagement = previousPosts.reduce((sum, post) => 
      sum + (post.likes || 0) + (post.comments || 0) + (post.shares || 0), 0
    )

    const engagementChange = previousEngagement > 0
      ? ((recentEngagement - previousEngagement) / previousEngagement) * 100
      : 0

    return NextResponse.json({
      totalEngagement,
      totalLikes,
      totalComments,
      totalShares,
      totalPosts,
      avgEngagementRate: Number(avgEngagementRate.toFixed(2)),
      topPost: topPost ? {
        id: topPost.id,
        caption: topPost.caption,
        engagement: (topPost.likes || 0) + (topPost.comments || 0) + (topPost.shares || 0),
        platform: topPost.platform,
      } : null,
      engagementChange: Number(engagementChange.toFixed(2)),
    })
  } catch (error) {
    console.error('Analytics summary error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

