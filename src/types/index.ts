// TulsaCrete Marketing Dashboard Types

// Business Configuration
export const BUSINESS_CONFIG = {
  name: 'TulsaCrete',
  website: 'tulsacrete.com',
  phone: '(918) 520-3823',
  location: 'Tulsa, Oklahoma',
  services: ['Driveways', 'Patios', 'Sidewalks', 'Demolition'] as const,
  usp: {
    experience: '50+ years',
    concreteStrength: '4000 PSI (33% stronger)',
    freeEstimates: true,
  },
  competitors: [
    'Alpha Concrete',
    'Tulsa Concrete Contractors',
    'Tulsa Paving & Concrete',
    'Oklahoma Concrete Pros',
  ],
  targetKeywords: [
    'concrete contractor Tulsa',
    'driveway installation Tulsa',
    'concrete patio Tulsa',
    'concrete sidewalk Tulsa',
    'concrete demolition Tulsa',
    'stamped concrete Tulsa',
    'concrete repair Tulsa',
    'residential concrete Tulsa',
    'commercial concrete Tulsa',
  ],
}

// Dashboard Metrics
export interface DashboardMetrics {
  websiteTraffic: {
    today: number
    week: number
    month: number
    trend: number
  }
  leads: {
    today: number
    week: number
    month: number
    trend: number
  }
  socialEngagement: {
    followers: number
    engagement: number
    posts: number
    trend: number
  }
  seoScore: {
    score: number
    issues: number
    improvements: number
  }
}

// SEO Types
export interface SeoAnalysis {
  onPage: OnPageSeoResult[]
  technical: TechnicalSeoResult[]
  keywords: KeywordRanking[]
  backlinks: BacklinkOverview
  recommendations: SeoRecommendation[]
}

export interface OnPageSeoResult {
  element: string
  status: 'good' | 'warning' | 'error'
  value: string
  suggestion?: string
}

export interface TechnicalSeoResult {
  item: string
  status: 'good' | 'warning' | 'error'
  score: number
  details: string
}

export interface KeywordRanking {
  keyword: string
  position: number
  previousPosition: number
  searchVolume: number
  difficulty: number
  url: string
  trend: 'up' | 'down' | 'stable'
}

export interface BacklinkOverview {
  totalBacklinks: number
  referringDomains: number
  domainAuthority: number
  toxicBacklinks: number
  recentBacklinks: BacklinkItem[]
}

export interface BacklinkItem {
  source: string
  url: string
  domainAuthority: number
  anchorText: string
  date: string
}

export interface SeoRecommendation {
  id: string
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  category: 'on-page' | 'technical' | 'content' | 'backlinks'
  impact: number
}

// GEO/Local SEO Types
export interface GeoAnalysis {
  googleBusinessProfile: GbpStatus
  localRankings: LocalRanking[]
  citations: CitationStatus[]
  reviews: ReviewSummary
  competitors: LocalCompetitor[]
  serviceAreas: ServiceArea[]
  napConsistency: NapStatus[]
}

export interface GbpStatus {
  claimed: boolean
  verified: boolean
  completeness: number
  photos: number
  posts: number
  questions: number
  categories: string[]
  issues: string[]
}

export interface LocalRanking {
  keyword: string
  mapPackPosition: number | null
  organicPosition: number | null
  previousMapPack: number | null
  previousOrganic: number | null
}

export interface CitationStatus {
  directory: string
  url: string
  status: 'consistent' | 'inconsistent' | 'missing'
  napMatch: boolean
  lastChecked: string
}

export interface ReviewSummary {
  google: { rating: number; count: number; recentCount: number }
  yelp: { rating: number; count: number; recentCount: number }
  facebook: { rating: number; count: number; recentCount: number }
  averageRating: number
  totalReviews: number
  responseRate: number
}

export interface LocalCompetitor {
  name: string
  rating: number
  reviewCount: number
  distance: string
  googleBusinessProfile: boolean
  topKeywords: string[]
}

export interface ServiceArea {
  city: string
  distance: string
  population: number
  ranking: number
  opportunity: 'high' | 'medium' | 'low'
}

export interface NapStatus {
  source: string
  name: string
  address: string
  phone: string
  isConsistent: boolean
  issues: string[]
}

// Social Media Types
export interface SocialContent {
  facebook: SocialPlatformData
  instagram: SocialPlatformData
  twitter: SocialPlatformData
  linkedin: SocialPlatformData
  tiktok: SocialPlatformData
  youtube: SocialPlatformData
  pinterest: SocialPlatformData
}

export interface SocialPlatformData {
  platform: string
  posts: SocialPostItem[]
  engagement: {
    followers: number
    engagementRate: number
    reach: number
    impressions: number
  }
  suggestions: ContentSuggestion[]
  hashtags: string[]
  bestPostingTimes: string[]
}

export interface SocialPostItem {
  id: string
  content: string
  image?: string
  scheduledAt?: string
  publishedAt?: string
  engagement: {
    likes: number
    comments: number
    shares: number
  }
  status: 'draft' | 'scheduled' | 'published'
}

export interface ContentSuggestion {
  type: 'post' | 'story' | 'video' | 'thread' | 'pin'
  content: string
  hashtags: string[]
  bestTime: string
  reason: string
}

// Content Marketing Types
export interface ContentIdeas {
  blogTopics: BlogTopic[]
  contentBriefs: ContentBrief[]
  faqs: FaqItem[]
  localContent: LocalContentIdea[]
  seasonalContent: SeasonalContent[]
}

export interface BlogTopic {
  title: string
  category: string
  keywords: string[]
  difficulty: 'easy' | 'medium' | 'hard'
  searchVolume: number
  intent: 'informational' | 'commercial' | 'transactional'
}

export interface ContentBrief {
  title: string
  outline: string[]
  targetKeywords: string[]
  wordCount: number
  competitorAnalysis: string[]
}

export interface FaqItem {
  question: string
  answer: string
  category: string
}

export interface LocalContentIdea {
  title: string
  area: string
  angle: string
  keywords: string[]
}

export interface SeasonalContent {
  season: string
  title: string
  publishDate: string
  keywords: string[]
  content: string
}

// Analytics Types
export interface AnalyticsReport {
  traffic: TrafficData
  leads: LeadData
  conversion: ConversionData
  campaigns: CampaignData[]
  roi: RoiData
}

export interface TrafficData {
  overview: {
    sessions: number
    users: number
    pageViews: number
    bounceRate: number
    avgSessionDuration: number
  }
  sources: TrafficSource[]
  pages: PagePerformance[]
  trends: TrendData[]
}

export interface TrafficSource {
  source: string
  sessions: number
  users: number
  percentage: number
  trend: number
}

export interface PagePerformance {
  page: string
  views: number
  uniqueViews: number
  avgTime: number
  bounceRate: number
}

export interface TrendData {
  date: string
  sessions: number
  users: number
  conversions: number
}

export interface LeadData {
  total: number
  bySource: LeadSource[]
  byService: LeadService[]
  byStatus: LeadStatus[]
  conversionRate: number
  avgValue: number
}

export interface LeadSource {
  source: string
  count: number
  percentage: number
  quality: number
}

export interface LeadService {
  service: string
  count: number
  percentage: number
  avgValue: number
}

export interface LeadStatus {
  status: string
  count: number
  percentage: number
}

export interface ConversionData {
  funnel: FunnelStep[]
  dropOffs: DropOff[]
  conversionRate: number
}

export interface FunnelStep {
  step: string
  visitors: number
  conversions: number
  rate: number
}

export interface DropOff {
  fromStep: string
  toStep: string
  dropOffRate: number
  reason: string
}

export interface CampaignData {
  name: string
  type: string
  spend: number
  impressions: number
  clicks: number
  conversions: number
  revenue: number
  roi: number
}

export interface RoiData {
  totalInvestment: number
  totalRevenue: number
  roi: number
  byChannel: ChannelRoi[]
}

export interface ChannelRoi {
  channel: string
  investment: number
  revenue: number
  roi: number
}

// Email Marketing Types
export interface EmailCampaigns {
  templates: EmailTemplate[]
  suggestions: CampaignSuggestion[]
  subjectLines: SubjectLine[]
  segments: EmailSegment[]
}

export interface EmailTemplate {
  id: string
  name: string
  type: 'newsletter' | 'promotion' | 'follow-up' | 'estimate'
  subject: string
  preview: string
  content: string
}

export interface CampaignSuggestion {
  title: string
  type: string
  audience: string
  trigger: string
  content: string
  timing: string
}

export interface SubjectLine {
  subject: string
  score: number
  suggestions: string[]
}

export interface EmailSegment {
  name: string
  size: number
  criteria: string
  engagement: number
}

// Competitor Analysis Types
export interface CompetitorAnalysis {
  competitors: CompetitorData[]
  comparison: CompetitorComparison
  opportunities: CompetitorOpportunity[]
  positioning: PositioningMap
}

export interface CompetitorData {
  name: string
  website: string
  seoScore: number
  organicKeywords: number
  organicTraffic: number
  backlinks: number
  domainAuthority: number
  socialPresence: SocialPresence
  reviews: CompetitorReviews
  strengths: string[]
  weaknesses: string[]
}

export interface SocialPresence {
  facebook: boolean
  instagram: boolean
  twitter: boolean
  linkedin: boolean
  followers: number
}

export interface CompetitorReviews {
  google: { rating: number; count: number }
  yelp: { rating: number; count: number }
  average: number
  sentiment: string
}

export interface CompetitorComparison {
  metrics: ComparisonMetric[]
  advantages: string[]
  disadvantages: string[]
}

export interface ComparisonMetric {
  metric: string
  you: number | string
  competitors: { name: string; value: number | string }[]
}

export interface CompetitorOpportunity {
  opportunity: string
  competitor: string
  impact: string
  difficulty: 'easy' | 'medium' | 'hard'
}

export interface PositioningMap {
  xAxis: string
  yAxis: string
  positions: { name: string; x: number; y: number }[]
}

// AI Generation Types
export interface AiGenerationRequest {
  type: 'social' | 'blog' | 'email' | 'ad' | 'review-response' | 'meta' | 'landing'
  platform?: string
  context: string
  tone?: 'professional' | 'friendly' | 'casual' | 'authoritative'
  length?: 'short' | 'medium' | 'long'
}

export interface AiGenerationResponse {
  content: string
  alternatives: string[]
  suggestions: string[]
}

// Lead Management Types
export interface LeadManagement {
  leads: LeadItem[]
  scoring: LeadScoring
  followUps: FollowUp[]
  attribution: AttributionData
}

export interface LeadItem {
  id: string
  name: string
  email: string
  phone: string
  source: string
  service: string
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost'
  score: number
  createdAt: string
  followUpAt?: string
  notes: string
}

export interface LeadScoring {
  criteria: ScoringCriteria[]
  averageScore: number
  highValueLeads: number
}

export interface ScoringCriteria {
  criterion: string
  points: number
  description: string
}

export interface FollowUp {
  leadId: string
  leadName: string
  scheduledAt: string
  type: 'call' | 'email' | 'visit'
  notes: string
}

export interface AttributionData {
  sources: AttributionSource[]
  firstTouch: { source: string; percentage: number }
  lastTouch: { source: string; percentage: number }
}

export interface AttributionSource {
  source: string
  leads: number
  conversions: number
  revenue: number
}

// Activity Types
export interface ActivityItem {
  id: string
  type: 'seo' | 'social' | 'lead' | 'email' | 'content' | 'review'
  title: string
  description: string
  severity: 'info' | 'warning' | 'success' | 'error'
  createdAt: string
}

// Dashboard State
export interface DashboardState {
  activeModule: ModuleType
  metrics: DashboardMetrics
  activities: ActivityItem[]
  notifications: Notification[]
}

export type ModuleType = 
  | 'overview'
  | 'seo'
  | 'geo'
  | 'social'
  | 'content'
  | 'analytics'
  | 'email'
  | 'competitors'
  | 'ai'
  | 'leads'

export interface Notification {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  message: string
  read: boolean
  createdAt: string
}
