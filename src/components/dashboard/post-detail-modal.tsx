'use client'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { usePost } from '@/lib/hooks/use-posts'
import { useDashboardStore } from '@/lib/stores/dashboard-store'
import { ExternalLink, Heart, MessageCircle, Share2, Calendar } from 'lucide-react'
import Image from 'next/image'

export function PostDetailModal() {
  const { selectedPostId, isModalOpen, closeModal } = useDashboardStore()
  const { data: post, isLoading } = usePost(selectedPostId)

  if (!isModalOpen) return null

  return (
    <Dialog open={isModalOpen} onOpenChange={closeModal}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Post Details</DialogTitle>
          <DialogDescription>Detailed analytics for this post</DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <p className="text-muted-foreground">Loading...</p>
          </div>
        ) : post ? (
          <div className="space-y-6">
            {post.thumbnail_url && (
              <div className="relative w-full aspect-square rounded-lg overflow-hidden bg-muted">
                <Image
                  src={post.thumbnail_url}
                  alt={post.caption || 'Post image'}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            )}

            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-1 text-xs font-medium rounded bg-black dark:bg-white text-white dark:text-black border border-black dark:border-white">
                  {post.platform}
                </span>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {new Date(post.posted_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </div>
              </div>
              <p className="text-sm text-foreground">{post.caption || 'No caption'}</p>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-lg border border-black dark:border-white bg-white dark:bg-black">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="h-4 w-4 text-black dark:text-white" />
                  <span className="text-sm font-medium">Likes</span>
                </div>
                <p className="text-2xl font-bold">{post.likes.toLocaleString()}</p>
              </div>

              <div className="p-4 rounded-lg border border-black dark:border-white bg-white dark:bg-black">
                <div className="flex items-center gap-2 mb-2">
                  <MessageCircle className="h-4 w-4 text-black dark:text-white" />
                  <span className="text-sm font-medium">Comments</span>
                </div>
                <p className="text-2xl font-bold">{post.comments.toLocaleString()}</p>
              </div>

              <div className="p-4 rounded-lg border border-black dark:border-white bg-white dark:bg-black">
                <div className="flex items-center gap-2 mb-2">
                  <Share2 className="h-4 w-4 text-black dark:text-white" />
                  <span className="text-sm font-medium">Shares</span>
                </div>
                <p className="text-2xl font-bold">{post.shares.toLocaleString()}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg border border-black dark:border-white bg-white dark:bg-black">
                <span className="text-sm font-medium text-muted-foreground">Total Engagement</span>
                <p className="text-2xl font-bold mt-2">
                  {(post.likes + post.comments + post.shares).toLocaleString()}
                </p>
              </div>

              <div className="p-4 rounded-lg border border-black dark:border-white bg-white dark:bg-black">
                <span className="text-sm font-medium text-muted-foreground">Engagement Rate</span>
                <p className="text-2xl font-bold mt-2">
                  {parseFloat(post.engagement_rate.toString()).toFixed(2)}%
                </p>
              </div>
            </div>

            <div className="pt-4 border-t">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
              >
                <ExternalLink className="h-4 w-4" />
                View on {post.platform}
              </a>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center py-8">
            <p className="text-muted-foreground">Post not found</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

