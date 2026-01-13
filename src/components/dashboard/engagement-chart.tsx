'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useEngagementChart } from '@/lib/hooks/use-analytics'
import { useDashboardStore } from '@/lib/stores/dashboard-store'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Skeleton } from '@/components/ui/skeleton'

export function EngagementChart() {
  const { data, isLoading } = useEngagementChart()
  const { chartView, setChartView } = useDashboardStore()

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Engagement Over Time</CardTitle>
          <div className="flex gap-2">
            <Button
              variant={chartView === 'line' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setChartView('line')}
            >
              Line
            </Button>
            <Button
              variant={chartView === 'area' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setChartView('area')}
            >
              Area
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="h-[300px] space-y-2">
            <Skeleton className="h-full w-full" />
          </div>
        ) : data && data.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            {chartView === 'line' ? (
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="engagement" 
                  stroke="hsl(var(--chart-1))" 
                  name="Total Engagement"
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="likes" 
                  stroke="hsl(var(--chart-2))" 
                  name="Likes"
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="comments" 
                  stroke="hsl(var(--chart-3))" 
                  name="Comments"
                  strokeWidth={2}
                />
              </LineChart>
            ) : (
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="engagement"
                  stackId="1"
                  stroke="hsl(var(--chart-1))"
                  fill="hsl(var(--chart-1))"
                  fillOpacity={0.6}
                  name="Total Engagement"
                />
                <Area
                  type="monotone"
                  dataKey="likes"
                  stackId="2"
                  stroke="hsl(var(--chart-2))"
                  fill="hsl(var(--chart-2))"
                  fillOpacity={0.6}
                  name="Likes"
                />
                <Area
                  type="monotone"
                  dataKey="comments"
                  stackId="3"
                  stroke="hsl(var(--chart-3))"
                  fill="hsl(var(--chart-3))"
                  fillOpacity={0.6}
                  name="Comments"
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        ) : (
          <div className="h-[300px] flex items-center justify-center">
            <p className="text-muted-foreground">No data available</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
