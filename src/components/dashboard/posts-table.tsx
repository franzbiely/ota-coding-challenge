'use client'

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { usePosts, Post } from '@/lib/hooks/use-posts'
import { useDashboardStore } from '@/lib/stores/dashboard-store'
import { formatDistanceToNow } from 'date-fns'
import { ArrowUpDown, ArrowUp, ArrowDown, Image as ImageIcon } from 'lucide-react'
import Image from 'next/image'

type SortField = 'posted_at' | 'likes' | 'comments' | 'shares' | 'engagement'
type SortDirection = 'asc' | 'desc'

export function PostsTable() {
  const { platformFilter, setPlatformFilter, setSelectedPost, openModal } = useDashboardStore()
  const { data: posts, isLoading, error } = usePosts(platformFilter)
  const [sortField, setSortField] = useState<SortField>('posted_at')
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc')

  const calculateEngagement = (post: Post) => {
    return (post.likes || 0) + (post.comments || 0) + (post.shares || 0)
  }

  const calculateEngagementRate = (post: Post) => {
    const engagement = calculateEngagement(post)
    // Mock follower count for engagement rate calculation
    const followers = 12500
    return followers > 0 ? ((engagement / followers) * 100).toFixed(2) : '0.00'
  }

  const sortedPosts = useMemo(() => {
    if (!posts) return []
    
    const sorted = [...posts].sort((a, b) => {
      let aValue: number
      let bValue: number

      switch (sortField) {
        case 'engagement':
          aValue = calculateEngagement(a)
          bValue = calculateEngagement(b)
          break
        case 'likes':
          aValue = a.likes || 0
          bValue = b.likes || 0
          break
        case 'comments':
          aValue = a.comments || 0
          bValue = b.comments || 0
          break
        case 'shares':
          aValue = a.shares || 0
          bValue = b.shares || 0
          break
        case 'posted_at':
        default:
          aValue = new Date(a.posted_at).getTime()
          bValue = new Date(b.posted_at).getTime()
          break
      }

      if (sortDirection === 'asc') {
        return aValue - bValue
      }
      return bValue - aValue
    })

    return sorted
  }, [posts, sortField, sortDirection])

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  const handleRowClick = (post: Post) => {
    setSelectedPost(post.id)
    openModal()
  }

  const SortButton = ({ field, children }: { field: SortField; children: React.ReactNode }) => (
    <Button
      variant="ghost"
      size="sm"
      className="h-8 gap-1"
      onClick={() => handleSort(field)}
    >
      {children}
      {sortField === field ? (
        sortDirection === 'asc' ? (
          <ArrowUp className="h-3 w-3" />
        ) : (
          <ArrowDown className="h-3 w-3" />
        )
      ) : (
        <ArrowUpDown className="h-3 w-3 opacity-50" />
      )}
    </Button>
  )

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Posts</CardTitle>
          <Select value={platformFilter} onValueChange={(value) => setPlatformFilter(value as any)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by platform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Platforms</SelectItem>
              <SelectItem value="Instagram">Instagram</SelectItem>
              <SelectItem value="TikTok">TikTok</SelectItem>
              <SelectItem value="Twitter">Twitter</SelectItem>
              <SelectItem value="Facebook">Facebook</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : error ? (
          <div className="p-4 bg-black dark:bg-white border border-black dark:border-white rounded-lg">
            <p className="text-white dark:text-black font-medium">Error loading posts</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {error instanceof Error ? error.message : 'Failed to fetch posts'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Thumbnail</TableHead>
                  <TableHead>Caption</TableHead>
                  <TableHead>Platform</TableHead>
                  <TableHead className="text-right">
                    <SortButton field="likes">Likes</SortButton>
                  </TableHead>
                  <TableHead className="text-right">
                    <SortButton field="comments">Comments</SortButton>
                  </TableHead>
                  <TableHead className="text-right">
                    <SortButton field="shares">Shares</SortButton>
                  </TableHead>
                  <TableHead className="text-right">
                    <SortButton field="engagement">Engagement</SortButton>
                  </TableHead>
                  <TableHead className="text-right">Engagement Rate</TableHead>
                  <TableHead>
                    <SortButton field="posted_at">Posted</SortButton>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedPosts.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="text-center text-muted-foreground py-8">
                      No posts found
                    </TableCell>
                  </TableRow>
                ) : (
                  sortedPosts.map((post) => (
                    <TableRow
                      key={post.id}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => handleRowClick(post)}
                    >
                      <TableCell>
                        {post.thumbnail_url ? (
                          <div className="relative w-12 h-12 rounded overflow-hidden bg-muted">
                            <Image
                              src={post.thumbnail_url}
                              alt={post.caption || 'Post thumbnail'}
                              fill
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                        ) : (
                          <div className="w-12 h-12 rounded bg-muted flex items-center justify-center">
                            <ImageIcon className="h-5 w-5 text-muted-foreground" />
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="max-w-[200px]">
                        <p className="truncate text-sm">
                          {post.caption || 'No caption'}
                        </p>
                      </TableCell>
                      <TableCell>
                        <span className="px-2 py-1 text-xs font-medium rounded bg-black dark:bg-white text-white dark:text-black border border-black dark:border-white">
                          {post.platform}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">{post.likes.toLocaleString()}</TableCell>
                      <TableCell className="text-right">{post.comments.toLocaleString()}</TableCell>
                      <TableCell className="text-right">{post.shares.toLocaleString()}</TableCell>
                      <TableCell className="text-right font-medium">
                        {calculateEngagement(post).toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        {calculateEngagementRate(post)}%
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDistanceToNow(new Date(post.posted_at), { addSuffix: true })}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
