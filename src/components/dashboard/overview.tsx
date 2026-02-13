'use client'

import {
  TrendingUp,
  TrendingDown,
  Users,
  Globe,
  BarChart3,
  Search,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock,
  Mail,
  Phone,
  Calendar,
  Zap,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { mockDashboardMetrics, mockActivities, mockSeoAnalysis, mockGeoAnalysis } from '@/lib/mock-data'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts'

const trafficData = [
  { name: 'Mon', visits: 120, leads: 3 },
  { name: 'Tue', visits: 145, leads: 5 },
  { name: 'Wed', visits: 132, leads: 4 },
  { name: 'Thu', visits: 168, leads: 6 },
  { name: 'Fri', visits: 156, leads: 4 },
  { name: 'Sat', visits: 98, leads: 2 },
  { name: 'Sun', visits: 87, leads: 2 },
]

interface MetricCardProps {
  title: string
  value: string | number
  subtitle: string
  trend?: number
  icon: React.ReactNode
  color: 'orange' | 'blue' | 'green' | 'purple'
}

function MetricCard({ title, value, subtitle, trend, icon, color }: MetricCardProps) {
  const colorClasses = {
    orange: 'bg-orange-50 text-orange-600 dark:bg-orange-950/30 dark:text-orange-400',
    blue: 'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-blue-400',
    green: 'bg-green-50 text-green-600 dark:bg-green-950/30 dark:text-green-400',
    purple: 'bg-purple-50 text-purple-600 dark:bg-purple-950/30 dark:text-purple-400',
  }

  return (
    <Card className="relative overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-slate-600 dark:text-slate-400">
          {title}
        </CardTitle>
        <div className={cn('rounded-lg p-2', colorClasses[color])}>{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-slate-900 dark:text-white">{value}</div>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-slate-500">{subtitle}</span>
          {trend !== undefined && (
            <div className={cn('flex items-center text-xs', trend >= 0 ? 'text-green-600' : 'text-red-600')}>
              {trend >= 0 ? <TrendingUp className="h-3 w-3 mr-0.5" /> : <TrendingDown className="h-3 w-3 mr-0.5" />}
              {Math.abs(trend)}%
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function QuickActionCard({ title, description, icon, onClick, color }: {
  title: string
  description: string
  icon: React.ReactNode
  onClick: () => void
  color: string
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 text-left transition-all hover:border-orange-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-orange-600"
    >
      <div className={cn('rounded-lg p-2', color)}>{icon}</div>
      <div>
        <h4 className="font-medium text-slate-900 dark:text-white">{title}</h4>
        <p className="text-xs text-slate-500">{description}</p>
      </div>
    </button>
  )
}

function ActivityFeedItem({ activity }: { activity: typeof mockActivities[0] }) {
  const severityConfig = {
    success: { icon: CheckCircle, color: 'text-green-500' },
    warning: { icon: AlertTriangle, color: 'text-yellow-500' },
    error: { icon: XCircle, color: 'text-red-500' },
    info: { icon: Clock, color: 'text-blue-500' },
  }

  const config = severityConfig[activity.severity]
  const Icon = config.icon

  const timeAgo = (date: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000)
    if (seconds < 60) return 'Just now'
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  }

  return (
    <div className="flex items-start gap-3 py-3">
      <div className={cn('mt-0.5', config.color)}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-900 dark:text-white">{activity.title}</p>
        <p className="text-xs text-slate-500 truncate">{activity.description}</p>
      </div>
      <span className="text-xs text-slate-400 whitespace-nowrap">{timeAgo(activity.createdAt)}</span>
    </div>
  )
}

function HealthScoreGauge({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 40
  const strokeDashoffset = circumference - (score / 100) * circumference

  const getColor = (score: number) => {
    if (score >= 80) return '#22c55e'
    if (score >= 60) return '#f59e0b'
    return '#ef4444'
  }

  return (
    <div className="relative flex flex-col items-center">
      <svg className="h-32 w-32 -rotate-90 transform">
        <circle
          cx="64"
          cy="64"
          r="40"
          stroke="currentColor"
          strokeWidth="12"
          fill="none"
          className="text-slate-200 dark:text-slate-700"
        />
        <circle
          cx="64"
          cy="64"
          r="40"
          stroke={getColor(score)}
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center top-1/2 -translate-y-1/2">
        <span className="text-3xl font-bold text-slate-900 dark:text-white">{score}</span>
        <span className="text-xs text-slate-500">Health Score</span>
      </div>
    </div>
  )
}

export function DashboardOverview() {
  const metrics = mockDashboardMetrics
  const activities = mockActivities

  const handleQuickAction = (action: string) => {
    console.log(`Quick action: ${action}`)
  }

  return (
    <div className="space-y-6 p-6">
      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Website Traffic"
          value={metrics.websiteTraffic.week.toLocaleString()}
          subtitle="This week"
          trend={metrics.websiteTraffic.trend}
          icon={<Globe className="h-4 w-4" />}
          color="orange"
        />
        <MetricCard
          title="New Leads"
          value={metrics.leads.week}
          subtitle="This week"
          trend={metrics.leads.trend}
          icon={<Users className="h-4 w-4" />}
          color="blue"
        />
        <MetricCard
          title="Social Engagement"
          value={`${metrics.socialEngagement.engagement}%`}
          subtitle="Engagement rate"
          trend={metrics.socialEngagement.trend}
          icon={<BarChart3 className="h-4 w-4" />}
          color="green"
        />
        <MetricCard
          title="SEO Score"
          value={metrics.seoScore.score}
          subtitle={`${metrics.seoScore.issues} issues to fix`}
          icon={<Search className="h-4 w-4" />}
          color="purple"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Traffic Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Traffic Overview</CardTitle>
            <CardDescription>Website visits and leads this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--background))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="visits"
                    stackId="1"
                    stroke="#f97316"
                    fill="#f97316"
                    fillOpacity={0.2}
                    name="Visits"
                  />
                  <Line type="monotone" dataKey="leads" stroke="#3b82f6" strokeWidth={2} name="Leads" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Marketing Health */}
        <Card>
          <CardHeader>
            <CardTitle>Marketing Health</CardTitle>
            <CardDescription>Overall marketing performance</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <HealthScoreGauge score={85} />
            <div className="mt-4 w-full space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">SEO</span>
                <span className="font-medium">72%</span>
              </div>
              <Progress value={72} className="h-2" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Social</span>
                <span className="font-medium">88%</span>
              </div>
              <Progress value={88} className="h-2" />
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Reviews</span>
                <span className="font-medium">95%</span>
              </div>
              <Progress value={95} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common marketing tasks</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3">
            <QuickActionCard
              title="Generate Social Post"
              description="Create AI-powered content"
              icon={<Zap className="h-4 w-4 text-white" />}
              onClick={() => handleQuickAction('social')}
              color="bg-orange-500"
            />
            <QuickActionCard
              title="SEO Recommendations"
              description="View optimization tasks"
              icon={<Search className="h-4 w-4 text-white" />}
              onClick={() => handleQuickAction('seo')}
              color="bg-blue-500"
            />
            <QuickActionCard
              title="Review Leads"
              description={`${metrics.leads.week} new leads this week`}
              icon={<Users className="h-4 w-4 text-white" />}
              onClick={() => handleQuickAction('leads')}
              color="bg-green-500"
            />
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Latest marketing updates</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-orange-500">
              View all
              <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {activities.slice(0, 6).map((activity) => (
                <ActivityFeedItem key={activity.id} activity={activity} />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* SEO & Local SEO Summary */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top SEO Issues */}
        <Card>
          <CardHeader>
            <CardTitle>Top SEO Priorities</CardTitle>
            <CardDescription>Issues requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockSeoAnalysis.recommendations.slice(0, 4).map((rec) => (
                <div
                  key={rec.id}
                  className="flex items-start gap-3 rounded-lg border border-slate-200 p-3 dark:border-slate-800"
                >
                  <div
                    className={cn(
                      'mt-0.5 rounded-full p-1',
                      rec.priority === 'high'
                        ? 'bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400'
                        : rec.priority === 'medium'
                        ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-950 dark:text-yellow-400'
                        : 'bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400'
                    )}
                  >
                    <AlertTriangle className="h-3 w-3" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{rec.title}</p>
                    <p className="text-xs text-slate-500">{rec.description}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {rec.category}
                      </Badge>
                      <span className="text-xs text-slate-400">Impact: {rec.impact}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Local SEO Status */}
        <Card>
          <CardHeader>
            <CardTitle>Local SEO Status</CardTitle>
            <CardDescription>Google Business Profile & local rankings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* GBP Status */}
              <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-slate-900 dark:text-white">Google Business Profile</h4>
                  <div className="flex items-center gap-1 text-green-500">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-xs font-medium">Verified</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div>
                    <span className="text-slate-500">Completeness:</span>
                    <span className="ml-1 font-medium">{mockGeoAnalysis.googleBusinessProfile.completeness}%</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Photos:</span>
                    <span className="ml-1 font-medium">{mockGeoAnalysis.googleBusinessProfile.photos}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Posts:</span>
                    <span className="ml-1 font-medium">{mockGeoAnalysis.googleBusinessProfile.posts}</span>
                  </div>
                </div>
              </div>

              {/* Ranking Summary */}
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-slate-900 dark:text-white">Local Rankings</h4>
                {mockGeoAnalysis.localRankings.slice(0, 3).map((ranking, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 truncate">{ranking.keyword}</span>
                    <div className="flex items-center gap-2">
                      {ranking.mapPackPosition && (
                        <Badge variant="outline" className="bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                          Map #{ranking.mapPackPosition}
                        </Badge>
                      )}
                      <Badge variant="outline" className="bg-slate-50 text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                        Organic #{ranking.organicPosition}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reviews Summary */}
              <div className="flex items-center justify-between rounded-lg border border-slate-200 p-3 dark:border-slate-800">
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">Average Rating</p>
                  <p className="text-xs text-slate-500">{mockGeoAnalysis.reviews.totalReviews} total reviews</p>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-2xl font-bold text-orange-500">{mockGeoAnalysis.reviews.averageRating}</span>
                  <span className="text-orange-500">★</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
