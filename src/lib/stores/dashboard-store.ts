import { create } from 'zustand'

type Platform = 'All' | 'Instagram' | 'TikTok' | 'Twitter' | 'Facebook'
type ChartView = 'line' | 'area'

interface DashboardState {
  platformFilter: Platform
  chartView: ChartView
  selectedPostId: string | null
  isModalOpen: boolean
  setPlatformFilter: (platform: Platform) => void
  setChartView: (view: ChartView) => void
  setSelectedPost: (postId: string | null) => void
  openModal: () => void
  closeModal: () => void
}

export const useDashboardStore = create<DashboardState>((set) => ({
  platformFilter: 'All',
  chartView: 'line',
  selectedPostId: null,
  isModalOpen: false,
  setPlatformFilter: (platform) => set({ platformFilter: platform }),
  setChartView: (view) => set({ chartView: view }),
  setSelectedPost: (postId) => set({ selectedPostId: postId }),
  openModal: () => set({ isModalOpen: true }),
  closeModal: () => set({ isModalOpen: false, selectedPostId: null }),
}))

