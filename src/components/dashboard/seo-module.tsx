'use client'

import { useState } from 'react'
import {
  Search,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  CheckCircle,
  XCircle,
  ExternalLink,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Globe,
  FileText,
  Zap,
  Link2,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { mockSeoAnalysis } from '@/lib/mock-data'
import type { SeoRecommendation } from '@/types'

function StatusIcon({ status }: { status: 'good' | 'warning' | 'error' }) {
  const config = {
    good: { icon: CheckCircle, color: 'text-green-500' },
    warning: { icon: AlertTriangle, color: 'text-yellow-500' },
    error: { icon: XCircle, color: 'text-red-500' },
  }
  const { icon: Icon, color } = config[status]
  return <Icon className={cn('h-5 w-5', color)} />
}

function TrendIcon({ trend }: { trend: 'up' | 'down' | 'stable' }) {
  const config = {
    up: { icon: TrendingUp, color: 'text-green-500' },
    down: { icon: TrendingDown, color: 'text-red-500' },
    stable: { icon: Minus, color: 'text-slate-400' },
  }
  const { icon: Icon, color } = config[trend]
  return <Icon className={cn('h-4 w-4', color)} />
}

function PriorityBadge({ priority }: { priority: 'high' | 'medium' | 'low' }) {
  const config = {
    high: { variant: 'destructive' as const, label: 'High' },
    medium: { variant: 'secondary' as const, label: 'Medium' },
    low: { variant: 'outline' as const, label: 'Low' },
  }
  const { variant, label } = config[priority]
  return <Badge variant={variant}>{label}</Badge>
}

function RecommendationCard({ recommendation }: { recommendation: SeoRecommendation }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-800">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <PriorityBadge priority={recommendation.priority} />
            <Badge variant="outline" className="text-xs">
              {recommendation.category}
            </Badge>
          </div>
          <h4 className="font-medium text-slate-900 dark:text-white">{recommendation.title}</h4>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Impact: {recommendation.impact}%</span>
          <Button variant="ghost" size="sm" onClick={() => setExpanded(!expanded)}>
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        </div>
      </div>
      {expanded && (
        <p className="mt-2 text-sm text-slate-500">{recommendation.description}</p>
      )}
    </div>
  )
}

export function SeoModule() {
  const seoData = mockSeoAnalysis
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleRefresh = async () => {
    setIsAnalyzing(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsAnalyzing(false)
  }

  const goodCount = seoData.onPage.filter((item) => item.status === 'good').length
  const warningCount = seoData.onPage.filter((item) => item.status === 'warning').length
  const errorCount = seoData.onPage.filter((item) => item.status === 'error').length

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">SEO Analysis</h2>
          <p className="text-slate-500">Analyze and optimize your website for search engines</p>
        </div>
        <Button onClick={handleRefresh} disabled={isAnalyzing} className="bg-orange-500 hover:bg-orange-600">
          {isAnalyzing ? (
            <>
              <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <RefreshCw className="mr-2 h-4 w-4" />
              Run Analysis
            </>
          )}
        </Button>
      </div>

      {/* Score Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500">{seoData.onPage.filter(k => k.status === 'good').length + seoData.technical.filter(k => k.status === 'good').length}</div>
              <p className="text-sm text-slate-500 mt-1">Elements Passing</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-500">{warningCount + seoData.technical.filter(k => k.status === 'warning').length}</div>
              <p className="text-sm text-slate-500 mt-1">Warnings</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-red-500">{errorCount + seoData.technical.filter(k => k.status === 'error').length}</div>
              <p className="text-sm text-slate-500 mt-1">Errors</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-500">{seoData.backlinks.totalBacklinks}</div>
              <p className="text-sm text-slate-500 mt-1">Backlinks</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="onpage" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="onpage" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            <span className="hidden sm:inline">On-Page</span>
          </TabsTrigger>
          <TabsTrigger value="technical" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            <span className="hidden sm:inline">Technical</span>
          </TabsTrigger>
          <TabsTrigger value="keywords" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Keywords</span>
          </TabsTrigger>
          <TabsTrigger value="backlinks" className="flex items-center gap-2">
            <Link2 className="h-4 w-4" />
            <span className="hidden sm:inline">Backlinks</span>
          </TabsTrigger>
          <TabsTrigger value="recommendations" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            <span className="hidden sm:inline">Actions</span>
          </TabsTrigger>
        </TabsList>

        {/* On-Page SEO */}
        <TabsContent value="onpage">
          <Card>
            <CardHeader>
              <CardTitle>On-Page SEO Analysis</CardTitle>
              <CardDescription>Check your website&apos;s on-page optimization elements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {seoData.onPage.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-lg border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <div className="flex items-center gap-3">
                      <StatusIcon status={item.status} />
                      <div>
                        <h4 className="font-medium text-slate-900 dark:text-white">{item.element}</h4>
                        <p className="text-sm text-slate-500 truncate max-w-md">{item.value}</p>
                      </div>
                    </div>
                    {item.suggestion && (
                      <Badge variant="outline" className="text-xs">
                        {item.suggestion}
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Technical SEO */}
        <TabsContent value="technical">
          <Card>
            <CardHeader>
              <CardTitle>Technical SEO Audit</CardTitle>
              <CardDescription>Technical performance and best practices</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {seoData.technical.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-lg border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <div className="flex items-center gap-3">
                      <StatusIcon status={item.status} />
                      <div>
                        <h4 className="font-medium text-slate-900 dark:text-white">{item.item}</h4>
                        <p className="text-sm text-slate-500">{item.details}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={item.score} className="w-20 h-2" />
                      <span className="text-sm font-medium w-10">{item.score}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Keyword Rankings */}
        <TabsContent value="keywords">
          <Card>
            <CardHeader>
              <CardTitle>Keyword Rankings</CardTitle>
              <CardDescription>Track your positions for target keywords</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <th className="text-left py-3 px-4 font-medium text-slate-500">Keyword</th>
                      <th className="text-center py-3 px-4 font-medium text-slate-500">Position</th>
                      <th className="text-center py-3 px-4 font-medium text-slate-500">Change</th>
                      <th className="text-center py-3 px-4 font-medium text-slate-500">Volume</th>
                      <th className="text-center py-3 px-4 font-medium text-slate-500">Difficulty</th>
                    </tr>
                  </thead>
                  <tbody>
                    {seoData.keywords.map((keyword, idx) => (
                      <tr key={idx} className="border-b border-slate-100 dark:border-slate-800/50">
                        <td className="py-3 px-4">
                          <div className="font-medium text-slate-900 dark:text-white">{keyword.keyword}</div>
                          <a
                            href={keyword.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-xs text-slate-500 hover:text-orange-500"
                          >
                            {keyword.url.replace('https://tulsacrete.com', '')}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </td>
                        <td className="text-center py-3 px-4">
                          <span className="text-lg font-bold text-slate-900 dark:text-white">
                            #{keyword.position}
                          </span>
                        </td>
                        <td className="text-center py-3 px-4">
                          <div className="flex items-center justify-center gap-1">
                            <TrendIcon trend={keyword.trend} />
                            <span
                              className={cn(
                                'text-sm',
                                keyword.trend === 'up'
                                  ? 'text-green-500'
                                  : keyword.trend === 'down'
                                  ? 'text-red-500'
                                  : 'text-slate-400'
                              )}
                            >
                              {keyword.previousPosition > keyword.position
                                ? `+${keyword.previousPosition - keyword.position}`
                                : keyword.previousPosition < keyword.position
                                ? `-${keyword.position - keyword.previousPosition}`
                                : '0'}
                            </span>
                          </div>
                        </td>
                        <td className="text-center py-3 px-4 text-slate-600 dark:text-slate-400">
                          {keyword.searchVolume.toLocaleString()}
                        </td>
                        <td className="text-center py-3 px-4">
                          <Progress value={keyword.difficulty} className="w-16 h-2 inline-block" />
                          <span className="ml-2 text-sm text-slate-500">{keyword.difficulty}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Backlinks */}
        <TabsContent value="backlinks">
          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{seoData.backlinks.totalBacklinks}</div>
                  <p className="text-sm text-slate-500">Total Backlinks</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{seoData.backlinks.referringDomains}</div>
                  <p className="text-sm text-slate-500">Referring Domains</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">{seoData.backlinks.domainAuthority}</div>
                  <p className="text-sm text-slate-500">Domain Authority</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-500">{seoData.backlinks.toxicBacklinks}</div>
                  <p className="text-sm text-slate-500">Toxic Backlinks</p>
                </div>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Backlinks</CardTitle>
              <CardDescription>Newest links pointing to your website</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {seoData.backlinks.recentBacklinks.map((backlink, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-lg border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <div>
                      <h4 className="font-medium text-slate-900 dark:text-white">{backlink.source}</h4>
                      <p className="text-sm text-slate-500">{backlink.anchorText}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm font-medium">DA: {backlink.domainAuthority}</div>
                        <div className="text-xs text-slate-500">{backlink.date}</div>
                      </div>
                      <a
                        href={backlink.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-orange-500"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Recommendations */}
        <TabsContent value="recommendations">
          <Card>
            <CardHeader>
              <CardTitle>SEO Recommendations</CardTitle>
              <CardDescription>Prioritized action items to improve your SEO</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {seoData.recommendations.map((rec) => (
                  <RecommendationCard key={rec.id} recommendation={rec} />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
