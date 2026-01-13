import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase/client'

export interface Post {
  id: string
  user_id: string
  platform: 'Instagram' | 'TikTok' | 'Twitter' | 'Facebook'
  caption: string | null
  thumbnail_url: string | null
  likes: number
  comments: number
  shares: number
  engagement_rate: number
  posted_at: string
  created_at: string
  updated_at: string
}

export function usePosts(platformFilter?: string) {
  return useQuery({
    queryKey: ['posts', platformFilter],
    queryFn: async () => {
      // Check if user is authenticated
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        throw new Error('Authentication required. Please sign in.')
      }

      let query = supabase.from('posts').select('*')
      
      if (platformFilter && platformFilter !== 'All') {
        query = query.eq('platform', platformFilter)
      }
      
      const { data, error } = await query.order('posted_at', { ascending: false })
      if (error) {
        console.error('Posts query error:', error)
        throw new Error(error.message || 'Failed to fetch posts')
      }
      return data as Post[]
    },
    retry: false,
  })
}

export function usePost(postId: string | null) {
  return useQuery({
    queryKey: ['post', postId],
    queryFn: async () => {
      if (!postId) return null
      
      // Check if user is authenticated
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        throw new Error('Authentication required. Please sign in.')
      }

      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', postId)
        .single()
      if (error) {
        console.error('Post query error:', error)
        throw new Error(error.message || 'Failed to fetch post')
      }
      return data as Post
    },
    enabled: !!postId,
    retry: false,
  })
}
