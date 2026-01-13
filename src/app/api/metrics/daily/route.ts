import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export const runtime = 'edge'

export async function GET(request: Request) {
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

    // Get query parameters
    const { searchParams } = new URL(request.url)
    const days = parseInt(searchParams.get('days') || '30', 10)
    const limit = Math.min(Math.max(days, 1), 90) // Limit between 1 and 90 days

    // Calculate date range
    const endDate = new Date()
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - limit)

    // Fetch daily metrics
    const { data: metrics, error: metricsError } = await supabase
      .from('daily_metrics')
      .select('*')
      .eq('user_id', user.id)
      .gte('date', startDate.toISOString().split('T')[0])
      .lte('date', endDate.toISOString().split('T')[0])
      .order('date', { ascending: true })

    if (metricsError) {
      return NextResponse.json(
        { error: 'Failed to fetch metrics' },
        { status: 500 }
      )
    }

    // If no metrics exist, generate from posts
    if (!metrics || metrics.length === 0) {
      const { data: posts, error: postsError } = await supabase
        .from('posts')
        .select('*')
        .eq('user_id', user.id)
        .gte('posted_at', startDate.toISOString())
        .lte('posted_at', endDate.toISOString())

      if (postsError) {
        return NextResponse.json(
          { error: 'Failed to fetch posts' },
          { status: 500 }
        )
      }

      // Aggregate posts by date
      const dailyData: Record<string, { engagement: number; likes: number; comments: number; shares: number }> = {}
      
      posts?.forEach(post => {
        const date = new Date(post.posted_at).toISOString().split('T')[0]
        if (!dailyData[date]) {
          dailyData[date] = { engagement: 0, likes: 0, comments: 0, shares: 0 }
        }
        dailyData[date].engagement += (post.likes || 0) + (post.comments || 0) + (post.shares || 0)
        dailyData[date].likes += post.likes || 0
        dailyData[date].comments += post.comments || 0
        dailyData[date].shares += post.shares || 0
      })

      // Format response
      const formatted = Object.entries(dailyData).map(([date, data]) => ({
        date,
        engagement: data.engagement,
        likes: data.likes,
        comments: data.comments,
        shares: data.shares,
      }))

      return NextResponse.json(formatted)
    }

    // Format metrics response
    const formatted = metrics.map(metric => ({
      date: metric.date,
      engagement: metric.total_engagement,
      likes: metric.total_likes,
      comments: metric.total_comments,
      shares: metric.total_shares,
    }))

    return NextResponse.json(formatted)
  } catch (error) {
    console.error('Daily metrics error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

