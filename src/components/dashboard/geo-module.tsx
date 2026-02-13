'use client'

import { useState } from 'react'
import {
  MapPin,
  Star,
  CheckCircle,
  AlertTriangle,
  XCircle,
  ExternalLink,
  Building2,
  Users,
  TrendingUp,
  Phone,
  Globe,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'
import { mockGeoAnalysis } from '@/lib/mock-data'

function CitationStatusBadge({ status }: { status: 'consistent' | 'inconsistent' | 'missing' }) {
  const config = {
    consistent: { icon: CheckCircle, color: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400' },
    inconsistent: { icon: AlertTriangle, color: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400' },
    missing: { icon: XCircle, color: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400' },
  }
  const { icon: Icon, color } = config[status]
  return (
    <Badge className={cn('gap-1', color)}>
      <Icon className="h-3 w-3" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  )
}

function OpportunityBadge({ opportunity }: { opportunity: 'high' | 'medium' | 'low' }) {
  const colors = {
    high: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400',
    medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400',
    low: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400',
  }
  return <Badge className={colors[opportunity]}>{opportunity.charAt(0).toUpperCase() + opportunity.slice(1)}</Badge>
}

export function GeoModule() {
  const geoData = mockGeoAnalysis

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Local SEO & GEO Marketing</h2>
          <p className="text-slate-500">Optimize your local presence and map rankings</p>
        </div>
        <Button className="bg-orange-500 hover:bg-orange-600">
          <MapPin className="mr-2 h-4 w-4" />
          Sync GBP Data
        </Button>
      </div>

      {/* Overview Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-950">
                <Building2 className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {geoData.googleBusinessProfile.completeness}%
                </div>
                <p className="text-sm text-slate-500">GBP Complete</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-950">
                <Star className="h-5 w-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {geoData.reviews.averageRating}
                </div>
                <p className="text-sm text-slate-500">Avg Rating</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-100 p-2 dark:bg-green-950">
                <Users className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {geoData.reviews.totalReviews}
                </div>
                <p className="text-sm text-slate-500">Total Reviews</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-950">
                <Globe className="h-5 w-5 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {geoData.citations.filter((c) => c.status === 'consistent').length}
                </div>
                <p className="text-sm text-slate-500">Citations OK</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="gbp" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="gbp">GBP</TabsTrigger>
          <TabsTrigger value="rankings">Rankings</TabsTrigger>
          <TabsTrigger value="citations">Citations</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
          <TabsTrigger value="competitors">Competitors</TabsTrigger>
        </TabsList>

        {/* Google Business Profile */}
        <TabsContent value="gbp">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-orange-500" />
                  Google Business Profile Status
                </CardTitle>
                <CardDescription>Your local business listing health</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Claimed</span>
                  {geoData.googleBusinessProfile.claimed ? (
                    <Badge className="bg-green-100 text-green-700">
                      <CheckCircle className="mr-1 h-3 w-3" /> Yes
                    </Badge>
                  ) : (
                    <Badge variant="destructive">
                      <XCircle className="mr-1 h-3 w-3" /> No
                    </Badge>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600 dark:text-slate-400">Verified</span>
                  {geoData.googleBusinessProfile.verified ? (
                    <Badge className="bg-green-100 text-green-700">
                      <CheckCircle className="mr-1 h-3 w-3" /> Yes
                    </Badge>
                  ) : (
                    <Badge variant="destructive">
                      <XCircle className="mr-1 h-3 w-3" /> No
                    </Badge>
                  )}
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-600 dark:text-slate-400">Profile Completeness</span>
                    <span className="font-medium">{geoData.googleBusinessProfile.completeness}%</span>
                  </div>
                  <Progress value={geoData.googleBusinessProfile.completeness} className="h-2" />
                </div>
                <div className="grid grid-cols-3 gap-4 pt-2">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">
                      {geoData.googleBusinessProfile.photos}
                    </div>
                    <p className="text-xs text-slate-500">Photos</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">
                      {geoData.googleBusinessProfile.posts}
                    </div>
                    <p className="text-xs text-slate-500">Posts</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-slate-900 dark:text-white">
                      {geoData.googleBusinessProfile.questions}
                    </div>
                    <p className="text-xs text-slate-500">Questions</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-slate-900 dark:text-white mb-2">Categories</h4>
                  <div className="flex flex-wrap gap-2">
                    {geoData.googleBusinessProfile.categories.map((cat, idx) => (
                      <Badge key={idx} variant="outline">
                        {cat}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-yellow-500" />
                  Issues & Recommendations
                </CardTitle>
                <CardDescription>Actions to improve your local presence</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {geoData.googleBusinessProfile.issues.map((issue, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-lg border border-yellow-200 bg-yellow-50 p-3 dark:border-yellow-900 dark:bg-yellow-950/30"
                    >
                      <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                      <p className="text-sm text-slate-700 dark:text-slate-300">{issue}</p>
                    </div>
                  ))}
                  <div className="mt-4">
                    <h4 className="font-medium text-slate-900 dark:text-white mb-3">Service Area Opportunities</h4>
                    <div className="space-y-2">
                      {geoData.serviceAreas.slice(0, 4).map((area, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between rounded-lg border border-slate-200 p-2 dark:border-slate-800"
                        >
                          <div>
                            <span className="font-medium text-slate-900 dark:text-white">{area.city}</span>
                            <span className="text-sm text-slate-500 ml-2">({area.distance})</span>
                          </div>
                          <OpportunityBadge opportunity={area.opportunity} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Local Rankings */}
        <TabsContent value="rankings">
          <Card>
            <CardHeader>
              <CardTitle>Local Search Rankings</CardTitle>
              <CardDescription>Map pack and organic positions for key terms</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <th className="text-left py-3 px-4 font-medium text-slate-500">Keyword</th>
                      <th className="text-center py-3 px-4 font-medium text-slate-500">Map Pack</th>
                      <th className="text-center py-3 px-4 font-medium text-slate-500">Organic</th>
                      <th className="text-center py-3 px-4 font-medium text-slate-500">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    {geoData.localRankings.map((ranking, idx) => (
                      <tr key={idx} className="border-b border-slate-100 dark:border-slate-800/50">
                        <td className="py-3 px-4 font-medium text-slate-900 dark:text-white">{ranking.keyword}</td>
                        <td className="text-center py-3 px-4">
                          {ranking.mapPackPosition ? (
                            <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400">
                              #{ranking.mapPackPosition}
                            </Badge>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>
                        <td className="text-center py-3 px-4">
                          <Badge variant="outline">#{ranking.organicPosition}</Badge>
                        </td>
                        <td className="text-center py-3 px-4">
                          <div className="flex items-center justify-center gap-1">
                            {ranking.mapPackPosition && ranking.previousMapPack && (
                              <span
                                className={cn(
                                  'text-sm',
                                  ranking.mapPackPosition < ranking.previousMapPack
                                    ? 'text-green-500'
                                    : ranking.mapPackPosition > ranking.previousMapPack
                                    ? 'text-red-500'
                                    : 'text-slate-400'
                                )}
                              >
                                {ranking.mapPackPosition < ranking.previousMapPack ? '↑' : ranking.mapPackPosition > ranking.previousMapPack ? '↓' : '='}
                                {Math.abs(ranking.mapPackPosition - (ranking.previousMapPack || 0))}
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Citations */}
        <TabsContent value="citations">
          <Card>
            <CardHeader>
              <CardTitle>Citation Consistency</CardTitle>
              <CardDescription>NAP consistency across local directories</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {geoData.citations.map((citation, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-lg border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-slate-100 p-2 dark:bg-slate-800">
                        <Globe className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-900 dark:text-white">{citation.directory}</h4>
                        <a
                          href={citation.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-slate-500 hover:text-orange-500"
                        >
                          View listing <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-500">Last checked: {citation.lastChecked}</span>
                      <CitationStatusBadge status={citation.status} />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reviews */}
        <TabsContent value="reviews">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Review Summary</CardTitle>
                <CardDescription>Ratings across platforms</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { platform: 'Google', data: geoData.reviews.google },
                  { platform: 'Yelp', data: geoData.reviews.yelp },
                  { platform: 'Facebook', data: geoData.reviews.facebook },
                ].map((item) => (
                  <div key={item.platform} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={cn(
                              'h-4 w-4',
                              star <= item.data.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'
                            )}
                          />
                        ))}
                      </div>
                      <span className="font-medium">{item.platform}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-slate-900 dark:text-white font-bold">{item.data.rating}</span>
                      <span className="text-sm text-slate-500">({item.data.count} reviews)</span>
                    </div>
                  </div>
                ))}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Response Rate</span>
                    <span className="font-bold text-slate-900 dark:text-white">{geoData.reviews.responseRate}%</span>
                  </div>
                  <Progress value={geoData.reviews.responseRate} className="h-2 mt-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>NAP Consistency</CardTitle>
                <CardDescription>Name, Address, Phone verification</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {geoData.napConsistency.map((nap, idx) => (
                    <div
                      key={idx}
                      className={cn(
                        'rounded-lg border p-3',
                        nap.isConsistent
                          ? 'border-green-200 bg-green-50 dark:border-green-900 dark:bg-green-950/30'
                          : 'border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30'
                      )}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-slate-900 dark:text-white">{nap.source}</span>
                        {nap.isConsistent ? (
                          <CheckCircle className="h-5 w-5 text-green-500" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-500" />
                        )}
                      </div>
                      {!nap.isConsistent && nap.issues.length > 0 && (
                        <div className="text-xs text-red-600 dark:text-red-400">
                          {nap.issues.join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Local Competitors */}
        <TabsContent value="competitors">
          <Card>
            <CardHeader>
              <CardTitle>Local Competitors</CardTitle>
              <CardDescription>Nearby businesses competing for local search</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {geoData.competitors.map((competitor, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-lg border border-slate-200 p-4 dark:border-slate-800"
                  >
                    <div className="flex items-center gap-4">
                      <div>
                        <h4 className="font-medium text-slate-900 dark:text-white">{competitor.name}</h4>
                        <p className="text-sm text-slate-500">{competitor.distance} away</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-center">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                          <span className="font-bold text-slate-900 dark:text-white">{competitor.rating}</span>
                        </div>
                        <p className="text-xs text-slate-500">{competitor.reviewCount} reviews</p>
                      </div>
                      <div className="text-center">
                        {competitor.googleBusinessProfile ? (
                          <Badge className="bg-green-100 text-green-700">GBP Active</Badge>
                        ) : (
                          <Badge variant="outline">No GBP</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
