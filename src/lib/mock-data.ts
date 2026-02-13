import type {
  DashboardMetrics,
  SeoAnalysis,
  GeoAnalysis,
  SocialContent,
  ContentIdeas,
  AnalyticsReport,
  EmailCampaigns,
  CompetitorAnalysis,
  LeadManagement,
  ActivityItem,
} from '@/types'

// Dashboard Metrics
export const mockDashboardMetrics: DashboardMetrics = {
  websiteTraffic: {
    today: 127,
    week: 892,
    month: 3456,
    trend: 12.5,
  },
  leads: {
    today: 5,
    week: 28,
    month: 97,
    trend: 8.3,
  },
  socialEngagement: {
    followers: 2456,
    engagement: 4.8,
    posts: 42,
    trend: 15.2,
  },
  seoScore: {
    score: 72,
    issues: 8,
    improvements: 14,
  },
}

// SEO Analysis
export const mockSeoAnalysis: SeoAnalysis = {
  onPage: [
    {
      element: 'Title Tag',
      status: 'good',
      value: 'TulsaCrete | Concrete Contractor Tulsa, OK | Driveways & Patios',
      suggestion: 'Good length (60 chars) and includes main keyword',
    },
    {
      element: 'Meta Description',
      status: 'warning',
      value: 'TulsaCrete offers professional concrete services...',
      suggestion: 'Consider adding a call-to-action and phone number',
    },
    {
      element: 'H1 Tag',
      status: 'good',
      value: 'Professional Concrete Services in Tulsa',
    },
    {
      element: 'H2 Tags',
      status: 'warning',
      value: '5 H2 tags found',
      suggestion: 'Add more keyword-rich H2 tags for services',
    },
    {
      element: 'Image Alt Tags',
      status: 'error',
      value: '12 images missing alt text',
      suggestion: 'Add descriptive alt text to all images',
    },
    {
      element: 'Internal Links',
      status: 'good',
      value: '24 internal links',
    },
    {
      element: 'Schema Markup',
      status: 'warning',
      value: 'LocalBusiness schema detected',
      suggestion: 'Add FAQ and Service schema for rich results',
    },
    {
      element: 'Content Length',
      status: 'good',
      value: '1,847 words on homepage',
    },
  ],
  technical: [
    {
      item: 'Page Speed (Desktop)',
      status: 'warning',
      score: 68,
      details: 'Large images slowing down load time',
    },
    {
      item: 'Page Speed (Mobile)',
      status: 'error',
      score: 42,
      details: 'Poor mobile performance - needs optimization',
    },
    {
      item: 'Mobile Friendly',
      status: 'good',
      score: 95,
      details: 'Site is responsive and mobile-friendly',
    },
    {
      item: 'SSL Certificate',
      status: 'good',
      score: 100,
      details: 'Valid SSL certificate installed',
    },
    {
      item: 'XML Sitemap',
      status: 'good',
      score: 100,
      details: 'Sitemap found and submitted to Google',
    },
    {
      item: 'Robots.txt',
      status: 'good',
      score: 100,
      details: 'Properly configured robots.txt',
    },
    {
      item: 'Core Web Vitals',
      status: 'warning',
      score: 72,
      details: 'LCP needs improvement (3.2s)',
    },
    {
      item: 'Canonical Tags',
      status: 'good',
      score: 100,
      details: 'All pages have proper canonical tags',
    },
  ],
  keywords: [
    {
      keyword: 'concrete contractor Tulsa',
      position: 4,
      previousPosition: 6,
      searchVolume: 720,
      difficulty: 45,
      url: 'https://tulsacrete.com',
      trend: 'up',
    },
    {
      keyword: 'driveway installation Tulsa',
      position: 7,
      previousPosition: 8,
      searchVolume: 480,
      difficulty: 38,
      url: 'https://tulsacrete.com/services/driveways',
      trend: 'up',
    },
    {
      keyword: 'concrete patio Tulsa',
      position: 3,
      previousPosition: 3,
      searchVolume: 390,
      difficulty: 32,
      url: 'https://tulsacrete.com/services/patios',
      trend: 'stable',
    },
    {
      keyword: 'concrete sidewalk Tulsa',
      position: 12,
      previousPosition: 15,
      searchVolume: 210,
      difficulty: 28,
      url: 'https://tulsacrete.com/services/sidewalks',
      trend: 'up',
    },
    {
      keyword: 'stamped concrete Tulsa',
      position: 18,
      previousPosition: 16,
      searchVolume: 320,
      difficulty: 52,
      url: 'https://tulsacrete.com/services/stamped',
      trend: 'down',
    },
    {
      keyword: 'concrete repair Tulsa',
      position: 8,
      previousPosition: 11,
      searchVolume: 260,
      difficulty: 35,
      url: 'https://tulsacrete.com/services/repair',
      trend: 'up',
    },
    {
      keyword: 'concrete demolition Tulsa',
      position: 5,
      previousPosition: 5,
      searchVolume: 170,
      difficulty: 22,
      url: 'https://tulsacrete.com/services/demolition',
      trend: 'stable',
    },
    {
      keyword: 'residential concrete Tulsa',
      position: 15,
      previousPosition: 19,
      searchVolume: 140,
      difficulty: 30,
      url: 'https://tulsacrete.com',
      trend: 'up',
    },
  ],
  backlinks: {
    totalBacklinks: 287,
    referringDomains: 52,
    domainAuthority: 28,
    toxicBacklinks: 3,
    recentBacklinks: [
      {
        source: 'Tulsa World Business Directory',
        url: 'https://tulsaworld.com/business/directory/construction',
        domainAuthority: 72,
        anchorText: 'TulsaCrete Concrete Services',
        date: '2024-01-15',
      },
      {
        source: 'Better Business Bureau',
        url: 'https://bbb.org/tulsa/concrete-contractors',
        domainAuthority: 85,
        anchorText: 'TulsaCrete',
        date: '2024-01-12',
      },
      {
        source: 'HomeAdvisor',
        url: 'https://homeadvisor.com/c.Concrete-Tulsa',
        domainAuthority: 78,
        anchorText: 'Concrete Contractor in Tulsa',
        date: '2024-01-10',
      },
      {
        source: 'Thumbtack',
        url: 'https://thumbtack.com/ok/tulsa/concrete-contractors',
        domainAuthority: 68,
        anchorText: 'Professional Concrete Services',
        date: '2024-01-08',
      },
    ],
  },
  recommendations: [
    {
      id: '1',
      title: 'Optimize Mobile Page Speed',
      description: 'Your mobile page speed score is 42/100. Compress images and enable lazy loading to improve performance.',
      priority: 'high',
      category: 'technical',
      impact: 85,
    },
    {
      id: '2',
      title: 'Add Missing Image Alt Text',
      description: '12 images are missing alt text. Add descriptive alt text with keywords for better accessibility and SEO.',
      priority: 'high',
      category: 'on-page',
      impact: 75,
    },
    {
      id: '3',
      title: 'Improve Core Web Vitals',
      description: 'Largest Contentful Paint (LCP) is 3.2s. Target is under 2.5s. Optimize above-the-fold content.',
      priority: 'high',
      category: 'technical',
      impact: 80,
    },
    {
      id: '4',
      title: 'Add FAQ Schema Markup',
      description: 'Implement FAQ schema to earn rich snippets in search results for common concrete questions.',
      priority: 'medium',
      category: 'on-page',
      impact: 60,
    },
    {
      id: '5',
      title: 'Build More Local Backlinks',
      description: 'Only 52 referring domains. Focus on local Tulsa business directories and partnerships.',
      priority: 'medium',
      category: 'backlinks',
      impact: 70,
    },
    {
      id: '6',
      title: 'Create Service-Specific Pages',
      description: 'Create dedicated pages for stamped concrete and concrete repair with detailed information.',
      priority: 'medium',
      category: 'content',
      impact: 65,
    },
  ],
}

// GEO/Local SEO Analysis
export const mockGeoAnalysis: GeoAnalysis = {
  googleBusinessProfile: {
    claimed: true,
    verified: true,
    completeness: 85,
    photos: 24,
    posts: 8,
    questions: 3,
    categories: ['Concrete Contractor', 'Masonry Contractor', 'General Contractor'],
    issues: [
      'Add more photos (aim for 50+)',
      'Respond to unanswered questions',
      'Post weekly updates for better visibility',
    ],
  },
  localRankings: [
    {
      keyword: 'concrete contractor Tulsa',
      mapPackPosition: 3,
      organicPosition: 4,
      previousMapPack: 4,
      previousOrganic: 6,
    },
    {
      keyword: 'driveway contractor Tulsa',
      mapPackPosition: 2,
      organicPosition: 5,
      previousMapPack: 3,
      previousOrganic: 7,
    },
    {
      keyword: 'concrete patio Tulsa',
      mapPackPosition: 4,
      organicPosition: 3,
      previousMapPack: 5,
      previousOrganic: 3,
    },
    {
      keyword: 'concrete companies near me',
      mapPackPosition: 5,
      organicPosition: 8,
      previousMapPack: 6,
      previousOrganic: 10,
    },
    {
      keyword: 'sidewalk repair Tulsa',
      mapPackPosition: null,
      organicPosition: 12,
      previousMapPack: null,
      previousOrganic: 15,
    },
  ],
  citations: [
    {
      directory: 'Google Business Profile',
      url: 'https://business.google.com/tulsacrete',
      status: 'consistent',
      napMatch: true,
      lastChecked: '2024-01-20',
    },
    {
      directory: 'Yelp',
      url: 'https://yelp.com/biz/tulsacrete-tulsa',
      status: 'consistent',
      napMatch: true,
      lastChecked: '2024-01-20',
    },
    {
      directory: 'Facebook',
      url: 'https://facebook.com/tulsacrete',
      status: 'consistent',
      napMatch: true,
      lastChecked: '2024-01-20',
    },
    {
      directory: 'BBB',
      url: 'https://bbb.org/tulsa/tulsacrete',
      status: 'consistent',
      napMatch: true,
      lastChecked: '2024-01-20',
    },
    {
      directory: 'Yellow Pages',
      url: 'https://yellowpages.com/tulsa-ok/tulsacrete',
      status: 'inconsistent',
      napMatch: false,
      lastChecked: '2024-01-20',
    },
    {
      directory: 'Angi (Angie\'s List)',
      url: 'https://angi.com/company/tulsacrete',
      status: 'missing',
      napMatch: false,
      lastChecked: '2024-01-20',
    },
    {
      directory: 'HomeAdvisor',
      url: 'https://homeadvisor.com/r/TulsaCrete',
      status: 'consistent',
      napMatch: true,
      lastChecked: '2024-01-20',
    },
    {
      directory: 'Thumbtack',
      url: 'https://thumbtack.com/-TulsaCrete',
      status: 'consistent',
      napMatch: true,
      lastChecked: '2024-01-20',
    },
  ],
  reviews: {
    google: { rating: 4.8, count: 87, recentCount: 12 },
    yelp: { rating: 4.5, count: 34, recentCount: 5 },
    facebook: { rating: 4.7, count: 52, recentCount: 8 },
    averageRating: 4.7,
    totalReviews: 173,
    responseRate: 78,
  },
  competitors: [
    {
      name: 'Alpha Concrete',
      rating: 4.6,
      reviewCount: 112,
      distance: '2.3 mi',
      googleBusinessProfile: true,
      topKeywords: ['concrete contractor', 'driveway', 'patio'],
    },
    {
      name: 'Tulsa Concrete Contractors',
      rating: 4.4,
      reviewCount: 67,
      distance: '3.1 mi',
      googleBusinessProfile: true,
      topKeywords: ['commercial concrete', 'foundations'],
    },
    {
      name: 'Tulsa Paving & Concrete',
      rating: 4.3,
      reviewCount: 89,
      distance: '4.5 mi',
      googleBusinessProfile: true,
      topKeywords: ['paving', 'driveway', 'parking lot'],
    },
    {
      name: 'Oklahoma Concrete Pros',
      rating: 4.5,
      reviewCount: 45,
      distance: '5.2 mi',
      googleBusinessProfile: true,
      topKeywords: ['residential concrete', 'stamped concrete'],
    },
  ],
  serviceAreas: [
    { city: 'Tulsa', distance: '0 mi', population: 411401, ranking: 3, opportunity: 'high' },
    { city: 'Broken Arrow', distance: '12 mi', population: 120000, ranking: 5, opportunity: 'high' },
    { city: 'Jenks', distance: '10 mi', population: 25000, ranking: 2, opportunity: 'high' },
    { city: 'Bixby', distance: '14 mi', population: 28000, ranking: 4, opportunity: 'medium' },
    { city: ' Owasso', distance: '15 mi', population: 38000, ranking: 6, opportunity: 'medium' },
    { city: 'Sand Springs', distance: '8 mi', population: 20000, ranking: 3, opportunity: 'medium' },
    { city: 'Sapulpa', distance: '16 mi', population: 22000, ranking: 7, opportunity: 'low' },
    { city: 'Claremore', distance: '25 mi', population: 19000, ranking: 8, opportunity: 'low' },
  ],
  napConsistency: [
    {
      source: 'Google',
      name: 'TulsaCrete',
      address: '123 Main St, Tulsa, OK 74103',
      phone: '(918) 520-3823',
      isConsistent: true,
      issues: [],
    },
    {
      source: 'Yelp',
      name: 'TulsaCrete',
      address: '123 Main St, Tulsa, OK 74103',
      phone: '(918) 520-3823',
      isConsistent: true,
      issues: [],
    },
    {
      source: 'Yellow Pages',
      name: 'Tulsa Crete',  // Inconsistent name
      address: '123 Main Street, Tulsa, OK 74103',  // Full "Street"
      phone: '(918) 520-3823',
      isConsistent: false,
      issues: ['Name format inconsistent', 'Address uses "Street" instead of "St"'],
    },
    {
      source: 'Facebook',
      name: 'TulsaCrete Concrete Services',
      address: '123 Main St, Tulsa, OK 74103',
      phone: '(918) 520-3823',
      isConsistent: true,
      issues: [],
    },
  ],
}

// Social Media Content
export const mockSocialContent: SocialContent = {
  facebook: {
    platform: 'Facebook',
    posts: [
      {
        id: 'fb1',
        content: 'Just completed a beautiful stamped concrete patio for the Johnson family in Broken Arrow! 🏠 The oak pattern looks amazing with their outdoor kitchen.',
        publishedAt: '2024-01-18T14:30:00Z',
        engagement: { likes: 45, comments: 12, shares: 8 },
        status: 'published',
      },
      {
        id: 'fb2',
        content: 'Did you know? Our 4000 PSI concrete is 33% stronger than standard concrete. That means your driveway will last for decades! 💪',
        publishedAt: '2024-01-16T10:00:00Z',
        engagement: { likes: 32, comments: 8, shares: 15 },
        status: 'published',
      },
    ],
    engagement: {
      followers: 1245,
      engagementRate: 4.2,
      reach: 8500,
      impressions: 12000,
    },
    suggestions: [
      {
        type: 'post',
        content: 'Share a before/after transformation of a driveway replacement project',
        hashtags: ['#TulsaConcrete', '#DrivewayTransformation', '#HomeImprovement'],
        bestTime: 'Tuesday 10:00 AM',
        reason: 'High engagement time for home improvement content',
      },
    ],
    hashtags: ['#TulsaConcrete', '#OklahomaConstruction', '#DrivewayRepair', '#ConcretePatio', '#HomeImprovement'],
    bestPostingTimes: ['Tuesday 10:00 AM', 'Thursday 2:00 PM', 'Saturday 9:00 AM'],
  },
  instagram: {
    platform: 'Instagram',
    posts: [
      {
        id: 'ig1',
        content: 'From cracked concrete to curb appeal! Swipe to see the transformation ➡️',
        publishedAt: '2024-01-17T16:00:00Z',
        engagement: { likes: 89, comments: 15, shares: 5 },
        status: 'published',
      },
    ],
    engagement: {
      followers: 856,
      engagementRate: 8.5,
      reach: 4200,
      impressions: 5800,
    },
    suggestions: [
      {
        type: 'story',
        content: 'Show a time-lapse of a concrete pour from start to finish',
        hashtags: ['#ConcretePour', '#BehindTheScenes', '#TulsaContractor'],
        bestTime: 'Thursday 11:00 AM',
        reason: 'Story engagement peaks mid-week',
      },
      {
        type: 'post',
        content: 'Feature a customer testimonial with their new patio',
        hashtags: ['#CustomerLove', '#PatioGoals', '#OutdoorLiving'],
        bestTime: 'Sunday 5:00 PM',
        reason: 'Weekend engagement is highest for lifestyle content',
      },
    ],
    hashtags: ['#TulsaConcrete', '#ConcreteWork', '#OklahomaHomes', '#StampedConcrete', '#DrivewayGoals'],
    bestPostingTimes: ['Monday 6:00 PM', 'Wednesday 11:00 AM', 'Friday 5:00 PM'],
  },
  twitter: {
    platform: 'X (Twitter)',
    posts: [
      {
        id: 'tw1',
        content: 'Thread: 5 signs your driveway needs replacement 🧵\n\n1. Multiple cracks wider than 1/4 inch\n2. Uneven surfaces causing tripping hazards\n3. Water pooling after rain...',
        publishedAt: '2024-01-19T09:00:00Z',
        engagement: { likes: 28, comments: 6, shares: 12 },
        status: 'published',
      },
    ],
    engagement: {
      followers: 234,
      engagementRate: 5.2,
      reach: 1800,
      impressions: 2400,
    },
    suggestions: [
      {
        type: 'thread',
        content: '"How to Choose the Right Concrete Contractor in Tulsa" - A helpful thread for homeowners',
        hashtags: ['#TulsaTips', '#HomeImprovement', '#ConcreteContractor'],
        bestTime: 'Monday 9:00 AM',
        reason: 'Educational content performs well on weekdays',
      },
    ],
    hashtags: ['#TulsaOK', '#Concrete', '#HomeImprovement', '#Construction'],
    bestPostingTimes: ['Monday 9:00 AM', 'Wednesday 12:00 PM', 'Friday 10:00 AM'],
  },
  linkedin: {
    platform: 'LinkedIn',
    posts: [
      {
        id: 'li1',
        content: 'Excited to announce our latest commercial project - a 50,000 sq ft parking lot for a new shopping center in South Tulsa. Our team is delivering quality concrete work on schedule!',
        publishedAt: '2024-01-15T08:00:00Z',
        engagement: { likes: 34, comments: 8, shares: 5 },
        status: 'published',
      },
    ],
    engagement: {
      followers: 156,
      engagementRate: 3.8,
      reach: 890,
      impressions: 1200,
    },
    suggestions: [
      {
        type: 'post',
        content: 'Share insights on commercial concrete maintenance for property managers',
        hashtags: ['#CommercialConstruction', '#PropertyManagement', '#TulsaBusiness'],
        bestTime: 'Tuesday 8:00 AM',
        reason: 'Business content performs best in early morning',
      },
    ],
    hashtags: ['#CommercialConcrete', '#TulsaBusiness', '#Construction', '#PropertyDevelopment'],
    bestPostingTimes: ['Tuesday 8:00 AM', 'Wednesday 9:00 AM', 'Thursday 7:30 AM'],
  },
  tiktok: {
    platform: 'TikTok',
    posts: [],
    engagement: {
      followers: 0,
      engagementRate: 0,
      reach: 0,
      impressions: 0,
    },
    suggestions: [
      {
        type: 'video',
        content: 'Satisfying concrete smoothing ASMR - watch the transformation',
        hashtags: ['#ConcreteASMR', '#SatisfyingVideos', '#ConstructionTikTok'],
        bestTime: 'Friday 7:00 PM',
        reason: 'Entertainment content peaks on weekend evenings',
      },
      {
        type: 'video',
        content: 'Day in the life of a concrete contractor - behind the scenes',
        hashtags: ['#DayInTheLife', '#ConcreteContractor', '#TradeWork'],
        bestTime: 'Saturday 2:00 PM',
        reason: 'Lifestyle content works well on weekends',
      },
    ],
    hashtags: ['#ConcreteTikTok', '#Construction', '#HomeReno', '#DIYHome'],
    bestPostingTimes: ['Thursday 6:00 PM', 'Friday 7:00 PM', 'Saturday 2:00 PM'],
  },
  youtube: {
    platform: 'YouTube',
    posts: [],
    engagement: {
      followers: 0,
      engagementRate: 0,
      reach: 0,
      impressions: 0,
    },
    suggestions: [
      {
        type: 'video',
        content: '"How We Pour a Perfect Driveway" - Full process from prep to finish',
        hashtags: ['#ConcreteDriveway', '#HowTo', '#Construction'],
        bestTime: 'Saturday 10:00 AM',
        reason: 'How-to content performs well on weekend mornings',
      },
      {
        type: 'video',
        content: 'Customer walkthrough: "Before and After Our Concrete Patio Installation"',
        hashtags: ['#PatioTransformation', '#BeforeAndAfter', '#OutdoorLiving'],
        bestTime: 'Sunday 11:00 AM',
        reason: 'Transformational content is popular on weekends',
      },
    ],
    hashtags: ['#ConcreteWork', '#HomeImprovement', '#DrivewayInstallation', '#TulsaOK'],
    bestPostingTimes: ['Saturday 10:00 AM', 'Sunday 11:00 AM'],
  },
  pinterest: {
    platform: 'Pinterest',
    posts: [],
    engagement: {
      followers: 0,
      engagementRate: 0,
      reach: 0,
      impressions: 0,
    },
    suggestions: [
      {
        type: 'pin',
        content: 'Stamped concrete patterns guide - which style is right for your home?',
        hashtags: ['#StampConcrete', '#PatioDesign', '#OutdoorLiving'],
        bestTime: 'Saturday 8:00 PM',
        reason: 'Home design inspiration peaks on weekend evenings',
      },
      {
        type: 'pin',
        content: 'Concrete patio Ideas for Small Backyards - 10 inspiring designs',
        hashtags: ['#SmallBackyard', '#PatioIdeas', '#ConcretePatio'],
        bestTime: 'Sunday 4:00 PM',
        reason: 'Planning content is popular on Sunday afternoons',
      },
    ],
    hashtags: ['#ConcretePatio', '#DrivewayDesign', '#OutdoorLiving', '#HomeImprovement'],
    bestPostingTimes: ['Saturday 8:00 PM', 'Sunday 4:00 PM'],
  },
}

// Content Ideas
export const mockContentIdeas: ContentIdeas = {
  blogTopics: [
    {
      title: 'How Much Does a Concrete Driveway Cost in Tulsa (2024 Guide)',
      category: 'Cost Guides',
      keywords: ['concrete driveway cost Tulsa', 'driveway installation price'],
      difficulty: 'easy',
      searchVolume: 590,
      intent: 'commercial',
    },
    {
      title: 'Stamped Concrete vs Pavers: Which is Better for Tulsa Patios?',
      category: 'Comparisons',
      keywords: ['stamped concrete vs pavers', 'patio materials Tulsa'],
      difficulty: 'medium',
      searchVolume: 320,
      intent: 'commercial',
    },
    {
      title: '5 Signs Your Concrete Driveway Needs Repair or Replacement',
      category: 'How-To',
      keywords: ['concrete repair Tulsa', 'driveway replacement signs'],
      difficulty: 'easy',
      searchVolume: 480,
      intent: 'informational',
    },
    {
      title: 'Best Time of Year to Pour Concrete in Oklahoma',
      category: 'Seasonal',
      keywords: ['concrete pouring weather Oklahoma', 'best season concrete'],
      difficulty: 'easy',
      searchVolume: 210,
      intent: 'informational',
    },
    {
      title: 'Concrete Pool Deck Ideas for Tulsa Backyards',
      category: 'Design Ideas',
      keywords: ['concrete pool deck', 'pool deck designs Tulsa'],
      difficulty: 'medium',
      searchVolume: 280,
      intent: 'commercial',
    },
    {
      title: 'How Long Does a Concrete Driveway Last in Oklahoma Climate?',
      category: 'Durability',
      keywords: ['concrete driveway lifespan', 'Oklahoma weather concrete'],
      difficulty: 'easy',
      searchVolume: 170,
      intent: 'informational',
    },
  ],
  contentBriefs: [
    {
      title: 'The Ultimate Guide to Concrete Driveways in Tulsa',
      outline: [
        'Introduction: Why concrete is the best choice for Tulsa homes',
        'Types of concrete driveways (standard, stamped, colored)',
        'Cost breakdown and factors affecting price',
        'Installation process step-by-step',
        'Maintenance tips for Oklahoma weather',
        'Why choose TulsaCrete (USP highlights)',
        'FAQ section',
        'Call to action: Get a free estimate',
      ],
      targetKeywords: ['concrete driveway Tulsa', 'driveway installation', 'driveway cost'],
      wordCount: 2500,
      competitorAnalysis: [
        'Alpha Concrete has a 1500-word guide - aim for 2500+',
        'Include more local Tulsa references',
        'Add FAQ schema for better visibility',
      ],
    },
  ],
  faqs: [
    {
      question: 'How much does a concrete driveway cost in Tulsa?',
      answer: 'A standard concrete driveway in Tulsa typically costs between $4-$8 per square foot. For a typical 2-car driveway (18x20), expect to pay $1,440-$2,880. Stamped or colored concrete can cost $8-$15 per square foot.',
      category: 'Pricing',
    },
    {
      question: 'How long does concrete take to cure?',
      answer: 'Concrete reaches about 70% of its strength in 7 days, but full curing takes 28 days. You can typically walk on it after 24-48 hours and drive on it after 7 days.',
      category: 'Process',
    },
    {
      question: 'What makes TulsaCrete different from other concrete contractors?',
      answer: 'TulsaCrete uses 4000 PSI concrete (33% stronger than standard), has over 50 years of experience, and offers free estimates. Our work is backed by comprehensive warranties.',
      category: 'Company',
    },
    {
      question: 'Do you offer financing options?',
      answer: 'Yes! We offer flexible financing options to make your concrete project affordable. Contact us for details on current financing specials.',
      category: 'Payment',
    },
    {
      question: 'What areas do you serve?',
      answer: 'We serve Tulsa and surrounding areas including Broken Arrow, Jenks, Bixby, Owasso, Sand Springs, and Claremore within a 25-mile radius.',
      category: 'Service Area',
    },
  ],
  localContent: [
    {
      title: 'Best Concrete Contractors in Broken Arrow: Complete Guide',
      area: 'Broken Arrow',
      angle: 'Target the growing Broken Arrow market with specific local content',
      keywords: ['concrete contractor Broken Arrow', 'Broken Arrow driveway'],
    },
    {
      title: 'Jenks Home Improvement: Why Concrete is the Top Choice',
      area: 'Jenks',
      angle: 'Focus on the affluent Jenks market and premium concrete options',
      keywords: ['Jenks concrete', 'concrete patio Jenks'],
    },
    {
      title: 'Bixby Concrete Services for New Construction Homes',
      area: 'Bixby',
      angle: 'Target new construction market in growing Bixby area',
      keywords: ['Bixby concrete contractor', 'new construction concrete Bixby'],
    },
  ],
  seasonalContent: [
    {
      season: 'Spring',
      title: 'Spring Concrete Projects: Prepare Your Tulsa Home for Summer',
      publishDate: 'March 1',
      keywords: ['spring concrete projects', 'concrete preparation Tulsa'],
      content: 'Blog post about spring being the perfect time for concrete projects before summer heat.',
    },
    {
      season: 'Summer',
      title: 'Summer Patio Ideas: Create Your Outdoor Living Space',
      publishDate: 'June 1',
      keywords: ['summer patio', 'outdoor living Tulsa'],
      content: 'Feature summer-ready concrete patio designs and outdoor kitchen ideas.',
    },
    {
      season: 'Fall',
      title: 'Fall Driveway Maintenance Tips Before Winter',
      publishDate: 'October 1',
      keywords: ['fall concrete maintenance', 'driveway winter prep'],
      content: 'Guide to preparing concrete surfaces for winter weather.',
    },
    {
      season: 'Winter',
      title: 'Indoor Concrete Projects: Garages and Basements',
      publishDate: 'December 1',
      keywords: ['garage floor concrete', 'basement concrete Tulsa'],
      content: 'Focus on indoor concrete projects during colder months.',
    },
  ],
}

// Analytics Report
export const mockAnalyticsReport: AnalyticsReport = {
  traffic: {
    overview: {
      sessions: 3456,
      users: 2847,
      pageViews: 8923,
      bounceRate: 42.3,
      avgSessionDuration: 185,
    },
    sources: [
      { source: 'Organic Search', sessions: 1523, users: 1289, percentage: 44, trend: 12.5 },
      { source: 'Direct', sessions: 823, users: 712, percentage: 24, trend: 5.2 },
      { source: 'Paid Search', sessions: 456, users: 389, percentage: 13, trend: 22.8 },
      { source: 'Social', sessions: 312, users: 267, percentage: 9, trend: 18.3 },
      { source: 'Referral', sessions: 234, users: 198, percentage: 7, trend: -3.2 },
      { source: 'Email', sessions: 108, users: 89, percentage: 3, trend: 45.2 },
    ],
    pages: [
      { page: '/', views: 2345, uniqueViews: 1987, avgTime: 145, bounceRate: 38 },
      { page: '/services/driveways', views: 1234, uniqueViews: 1056, avgTime: 178, bounceRate: 35 },
      { page: '/services/patios', views: 987, uniqueViews: 856, avgTime: 156, bounceRate: 42 },
      { page: '/contact', views: 756, uniqueViews: 678, avgTime: 89, bounceRate: 28 },
      { page: '/about', views: 534, uniqueViews: 489, avgTime: 134, bounceRate: 45 },
    ],
    trends: generateTrendData(),
  },
  leads: {
    total: 97,
    bySource: [
      { source: 'Website Form', count: 42, percentage: 43.3, quality: 78 },
      { source: 'Phone Call', count: 28, percentage: 28.9, quality: 85 },
      { source: 'Google Ads', count: 15, percentage: 15.5, quality: 72 },
      { source: 'Referral', count: 8, percentage: 8.2, quality: 92 },
      { source: 'Social Media', count: 4, percentage: 4.1, quality: 65 },
    ],
    byService: [
      { service: 'Driveways', count: 38, percentage: 39.2, avgValue: 4500 },
      { service: 'Patios', count: 28, percentage: 28.9, avgValue: 3800 },
      { service: 'Sidewalks', count: 18, percentage: 18.6, avgValue: 1200 },
      { service: 'Demolition', count: 8, percentage: 8.2, avgValue: 2500 },
      { service: 'Other', count: 5, percentage: 5.1, avgValue: 1800 },
    ],
    byStatus: [
      { status: 'New', count: 23, percentage: 23.7 },
      { status: 'Contacted', count: 18, percentage: 18.6 },
      { status: 'Qualified', count: 32, percentage: 33.0 },
      { status: 'Converted', count: 15, percentage: 15.5 },
      { status: 'Lost', count: 9, percentage: 9.3 },
    ],
    conversionRate: 15.5,
    avgValue: 3200,
  },
  conversion: {
    funnel: [
      { step: 'Website Visit', visitors: 3456, conversions: 3456, rate: 100 },
      { step: 'Service Page View', visitors: 2221, conversions: 2221, rate: 64.3 },
      { step: 'Contact Page', visitors: 756, conversions: 756, rate: 21.9 },
      { step: 'Form Started', visitors: 234, conversions: 234, rate: 6.8 },
      { step: 'Form Submitted', visitors: 152, conversions: 152, rate: 4.4 },
      { step: 'Lead Created', visitors: 97, conversions: 97, rate: 2.8 },
    ],
    dropOffs: [
      { fromStep: 'Website Visit', toStep: 'Service Page View', dropOffRate: 35.7, reason: 'Homepage engagement' },
      { fromStep: 'Contact Page', toStep: 'Form Started', dropOffRate: 69.0, reason: 'Form complexity or hesitancy' },
      { fromStep: 'Form Started', toStep: 'Form Submitted', dropOffRate: 35.0, reason: 'Form abandonment' },
    ],
    conversionRate: 2.8,
  },
  campaigns: [
    { name: 'Google Ads - Driveway', type: 'Search', spend: 1200, impressions: 45000, clicks: 890, conversions: 15, revenue: 67500, roi: 5525 },
    { name: 'Google Ads - Patio', type: 'Search', spend: 800, impressions: 28000, clicks: 560, conversions: 8, revenue: 30400, roi: 3700 },
    { name: 'Facebook - Brand', type: 'Social', spend: 400, impressions: 85000, clicks: 1200, conversions: 4, revenue: 15200, roi: 3700 },
    { name: 'Email Newsletter', type: 'Email', spend: 50, impressions: 1200, clicks: 180, conversions: 5, revenue: 19000, roi: 37900 },
  ],
  roi: {
    totalInvestment: 2450,
    totalRevenue: 132100,
    roi: 5292,
    byChannel: [
      { channel: 'Google Ads', investment: 2000, revenue: 97900, roi: 4795 },
      { channel: 'Facebook Ads', investment: 400, revenue: 15200, roi: 3700 },
      { channel: 'Email Marketing', investment: 50, revenue: 19000, roi: 37900 },
    ],
  },
}

function generateTrendData() {
  const data = []
  for (let i = 29; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    data.push({
      date: date.toISOString().split('T')[0],
      sessions: Math.floor(100 + Math.random() * 50),
      users: Math.floor(80 + Math.random() * 40),
      conversions: Math.floor(Math.random() * 5),
    })
  }
  return data
}

// Email Campaigns
export const mockEmailCampaigns: EmailCampaigns = {
  templates: [
    {
      id: 'tpl1',
      name: 'Free Estimate Follow-Up',
      type: 'follow-up',
      subject: 'Your Free Concrete Estimate from TulsaCrete',
      preview: 'Thank you for your interest in our concrete services...',
      content: 'Hi [Name],\n\nThank you for requesting a free estimate for your concrete project. We\'ll be in touch within 24 hours to schedule your consultation.\n\nIn the meantime, feel free to explore our portfolio at tulsacrete.com.\n\nBest regards,\nThe TulsaCrete Team\n(918) 520-3823',
    },
    {
      id: 'tpl2',
      name: 'Seasonal Promotion',
      type: 'promotion',
      subject: 'Spring Special: 10% Off Driveway Installation',
      preview: 'Get ready for summer with a new concrete driveway...',
      content: 'Hi [Name],\n\nSpring is here, and it\'s the perfect time to upgrade your driveway! For a limited time, get 10% off any driveway installation.\n\nOur 4000 PSI concrete is 33% stronger than standard concrete, ensuring your driveway lasts for decades.\n\nCall us at (918) 520-3823 or reply to schedule your free estimate.\n\nOffer expires April 30th.',
    },
    {
      id: 'tpl3',
      name: 'Project Complete',
      type: 'follow-up',
      subject: 'Your New Concrete Project is Complete! 🎉',
      preview: 'Thank you for choosing TulsaCrete...',
      content: 'Hi [Name],\n\nYour concrete project is complete! We hope you love your new [Project Type] as much as we enjoyed creating it for you.\n\nMaintenance Tips:\n- Wait 7 days before driving on your new concrete\n- Seal your concrete every 2-3 years for best results\n- Avoid salt-based deicers in winter\n\nWe\'d love your feedback! If you\'re happy with our work, please consider leaving us a review on Google.\n\nThe TulsaCrete Team',
    },
  ],
  suggestions: [
    {
      title: 'Post-Project Review Request',
      type: 'follow-up',
      audience: 'Recent customers (7 days post-completion)',
      trigger: 'Project marked complete',
      content: 'Ask satisfied customers for Google reviews to boost local SEO',
      timing: '7 days after project completion',
    },
    {
      title: 'Spring Driveway Special',
      type: 'promotion',
      audience: 'Past leads who didn\'t convert',
      trigger: 'Seasonal',
      content: 'Offer 10% discount for driveway projects booked in March/April',
      timing: 'March 1st',
    },
    {
      title: 'Annual Maintenance Reminder',
      type: 'newsletter',
      audience: 'Customers from 2+ years ago',
      trigger: 'Anniversary of project',
      content: 'Remind about concrete sealing and maintenance',
      timing: 'Anniversary of project completion',
    },
  ],
  subjectLines: [
    {
      subject: 'Your free estimate from TulsaCrete',
      score: 72,
      suggestions: ['Add urgency with "Your estimate is ready"', 'Include specific service type'],
    },
    {
      subject: 'Spring Special: Save 10% on your new driveway',
      score: 85,
      suggestions: ['Good use of offer and seasonality'],
    },
    {
      subject: 'Quick question about your concrete project',
      score: 68,
      suggestions: ['Personal approach works well - test with A/B'],
    },
  ],
  segments: [
    { name: 'New Leads', size: 45, criteria: 'Lead created within 30 days', engagement: 32 },
    { name: 'Past Customers', size: 234, criteria: 'Completed projects', engagement: 45 },
    { name: 'Driveway Interest', size: 89, criteria: 'Requested driveway quote', engagement: 38 },
    { name: 'Patio Interest', size: 67, criteria: 'Requested patio quote', engagement: 42 },
    { name: 'Unengaged', size: 156, criteria: 'No opens in 90 days', engagement: 0 },
  ],
}

// Competitor Analysis
export const mockCompetitorAnalysis: CompetitorAnalysis = {
  competitors: [
    {
      name: 'Alpha Concrete',
      website: 'alphaconcreteok.com',
      seoScore: 78,
      organicKeywords: 234,
      organicTraffic: 2100,
      backlinks: 456,
      domainAuthority: 32,
      socialPresence: {
        facebook: true,
        instagram: true,
        twitter: false,
        linkedin: false,
        followers: 1850,
      },
      reviews: {
        google: { rating: 4.6, count: 112 },
        yelp: { rating: 4.3, count: 28 },
        average: 4.5,
        sentiment: 'Mostly positive, some complaints about scheduling',
      },
      strengths: ['Strong Google ranking', 'Active social media', 'Many reviews'],
      weaknesses: ['Poor mobile site', 'Limited service pages', 'No blog content'],
    },
    {
      name: 'Tulsa Concrete Contractors',
      website: 'tulsaconcretecontractors.com',
      seoScore: 65,
      organicKeywords: 156,
      organicTraffic: 1200,
      backlinks: 234,
      domainAuthority: 25,
      socialPresence: {
        facebook: true,
        instagram: false,
        twitter: false,
        linkedin: true,
        followers: 890,
      },
      reviews: {
        google: { rating: 4.4, count: 67 },
        yelp: { rating: 4.0, count: 18 },
        average: 4.3,
        sentiment: 'Good quality work but communication issues',
      },
      strengths: ['Commercial focus', 'Professional website', 'BBB accredited'],
      weaknesses: ['Limited online presence', 'Fewer reviews', 'Weak local SEO'],
    },
    {
      name: 'Tulsa Paving & Concrete',
      website: 'tulsapavingandconcrete.com',
      seoScore: 72,
      organicKeywords: 189,
      organicTraffic: 1560,
      backlinks: 312,
      domainAuthority: 28,
      socialPresence: {
        facebook: true,
        instagram: true,
        twitter: true,
        linkedin: false,
        followers: 1230,
      },
      reviews: {
        google: { rating: 4.3, count: 89 },
        yelp: { rating: 4.2, count: 22 },
        average: 4.3,
        sentiment: 'Good for paving, mixed for concrete quality',
      },
      strengths: ['Strong paving niche', 'Active on multiple platforms', 'Good content'],
      weaknesses: ['Not concrete specialists', 'Weaker residential portfolio'],
    },
  ],
  comparison: {
    metrics: [
      {
        metric: 'SEO Score',
        you: 72,
        competitors: [
          { name: 'Alpha Concrete', value: 78 },
          { name: 'Tulsa Concrete Contractors', value: 65 },
          { name: 'Tulsa Paving & Concrete', value: 72 },
        ],
      },
      {
        metric: 'Google Rating',
        you: 4.8,
        competitors: [
          { name: 'Alpha Concrete', value: 4.6 },
          { name: 'Tulsa Concrete Contractors', value: 4.4 },
          { name: 'Tulsa Paving & Concrete', value: 4.3 },
        ],
      },
      {
        metric: 'Review Count',
        you: 87,
        competitors: [
          { name: 'Alpha Concrete', value: 112 },
          { name: 'Tulsa Concrete Contractors', value: 67 },
          { name: 'Tulsa Paving & Concrete', value: 89 },
        ],
      },
      {
        metric: 'Domain Authority',
        you: 28,
        competitors: [
          { name: 'Alpha Concrete', value: 32 },
          { name: 'Tulsa Concrete Contractors', value: 25 },
          { name: 'Tulsa Paving & Concrete', value: 28 },
        ],
      },
    ],
    advantages: [
      'Highest Google rating (4.8)',
      'Specialized in residential concrete',
      '50+ years experience messaging',
      '4000 PSI stronger concrete USP',
    ],
    disadvantages: [
      'Fewer total reviews than Alpha Concrete',
      'Lower domain authority than Alpha Concrete',
      'Less social media presence than competitors',
    ],
  },
  opportunities: [
    {
      opportunity: 'Capture more reviews to surpass Alpha Concrete',
      competitor: 'Alpha Concrete',
      impact: 'High - increased trust and local ranking',
      difficulty: 'easy',
    },
    {
      opportunity: 'Create commercial concrete landing page',
      competitor: 'Tulsa Concrete Contractors',
      impact: 'Medium - new market segment',
      difficulty: 'medium',
    },
    {
      opportunity: 'Start YouTube channel for project showcases',
      competitor: 'None (gap in market)',
      impact: 'High - differentiate from all competitors',
      difficulty: 'medium',
    },
    {
      opportunity: 'Build more local backlinks and citations',
      competitor: 'All competitors',
      impact: 'High - improve domain authority',
      difficulty: 'medium',
    },
  ],
  positioning: {
    xAxis: 'Price Point',
    yAxis: 'Service Quality',
    positions: [
      { name: 'TulsaCrete (You)', x: 65, y: 90 },
      { name: 'Alpha Concrete', x: 70, y: 75 },
      { name: 'Tulsa Concrete Contractors', x: 55, y: 70 },
      { name: 'Tulsa Paving & Concrete', x: 50, y: 65 },
    ],
  },
}

// Lead Management
export const mockLeadManagement: LeadManagement = {
  leads: [
    { id: '1', name: 'John Smith', email: 'john@email.com', phone: '(918) 555-0101', source: 'Website Form', service: 'Driveway', status: 'new', score: 75, createdAt: '2024-01-20T10:30:00Z', notes: 'Looking for stamped concrete driveway' },
    { id: '2', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '(918) 555-0102', source: 'Phone Call', service: 'Patio', status: 'contacted', score: 82, createdAt: '2024-01-19T14:00:00Z', notes: 'Wants outdoor kitchen integration', followUpAt: '2024-01-22T09:00:00Z' },
    { id: '3', name: 'Mike Davis', email: 'mike@email.com', phone: '(918) 555-0103', source: 'Google Ads', service: 'Sidewalk', status: 'qualified', score: 65, createdAt: '2024-01-18T09:15:00Z', notes: 'HOA requirement, needs permit help' },
    { id: '4', name: 'Jennifer Wilson', email: 'jen@email.com', phone: '(918) 555-0104', source: 'Referral', service: 'Driveway', status: 'converted', score: 91, createdAt: '2024-01-15T16:45:00Z', notes: 'Referred by Tom at 123 Oak St' },
    { id: '5', name: 'Robert Brown', email: 'rob@email.com', phone: '(918) 555-0105', source: 'Website Form', service: 'Demolition', status: 'new', score: 58, createdAt: '2024-01-20T08:00:00Z', notes: 'Removing old concrete for pool installation' },
    { id: '6', name: 'Amanda Clark', email: 'amanda@email.com', phone: '(918) 555-0106', source: 'Social Media', service: 'Patio', status: 'contacted', score: 70, createdAt: '2024-01-17T11:30:00Z', notes: 'Saw Facebook post, interested in stamped', followUpAt: '2024-01-21T14:00:00Z' },
    { id: '7', name: 'David Lee', email: 'david@email.com', phone: '(918) 555-0107', source: 'Phone Call', service: 'Driveway', status: 'lost', score: 45, createdAt: '2024-01-10T13:00:00Z', notes: 'Went with competitor due to timing' },
  ],
  scoring: {
    criteria: [
      { criterion: 'Service requested: Driveway or Patio', points: 20, description: 'Higher value services' },
      { criterion: 'Phone number provided', points: 15, description: 'Multiple contact methods' },
      { criterion: 'Immediate timeline', points: 15, description: 'Ready to start within 30 days' },
      { criterion: 'Source: Referral', points: 20, description: 'Trust already established' },
      { criterion: 'Source: Organic Search', points: 10, description: 'Active intent' },
      { criterion: 'Returning visitor', points: 10, description: 'Shown continued interest' },
      { criterion: 'Mobile device', points: 5, description: 'Intent to call' },
    ],
    averageScore: 69,
    highValueLeads: 12,
  },
  followUps: [
    { leadId: '2', leadName: 'Sarah Johnson', scheduledAt: '2024-01-22T09:00:00Z', type: 'call', notes: 'Follow up on patio quote' },
    { leadId: '6', leadName: 'Amanda Clark', scheduledAt: '2024-01-21T14:00:00Z', type: 'email', notes: 'Send stamped concrete samples' },
    { leadId: '1', leadName: 'John Smith', scheduledAt: '2024-01-21T10:00:00Z', type: 'call', notes: 'Initial contact - driveway inquiry' },
  ],
  attribution: {
    sources: [
      { source: 'Website Form', leads: 42, conversions: 15, revenue: 67500 },
      { source: 'Phone Call', leads: 28, conversions: 12, revenue: 54000 },
      { source: 'Google Ads', leads: 15, conversions: 4, revenue: 18000 },
      { source: 'Referral', leads: 8, conversions: 6, revenue: 27000 },
      { source: 'Social Media', leads: 4, conversions: 1, revenue: 3800 },
    ],
    firstTouch: { source: 'Organic Search', percentage: 45 },
    lastTouch: { source: 'Direct', percentage: 32 },
  },
}

// Activity Feed
export const mockActivities: ActivityItem[] = [
  { id: '1', type: 'lead', title: 'New Lead: John Smith', description: 'Driveway inquiry via website form', severity: 'success', createdAt: '2024-01-20T10:30:00Z' },
  { id: '2', type: 'seo', title: 'Keyword Ranking Improved', description: '"concrete contractor Tulsa" moved from #6 to #4', severity: 'success', createdAt: '2024-01-20T09:00:00Z' },
  { id: '3', type: 'review', title: 'New 5-Star Google Review', description: 'Great review from Jennifer Wilson - "Amazing work!"', severity: 'success', createdAt: '2024-01-19T15:30:00Z' },
  { id: '4', type: 'social', title: 'Facebook Post Published', description: 'Patio transformation post reached 1,200 people', severity: 'info', createdAt: '2024-01-19T14:00:00Z' },
  { id: '5', type: 'seo', title: 'Technical SEO Issue Found', description: 'Mobile page speed score dropped to 42/100', severity: 'warning', createdAt: '2024-01-19T08:00:00Z' },
  { id: '6', type: 'lead', title: 'Lead Converted: Jennifer Wilson', description: 'Driveway project - $5,400 contract signed', severity: 'success', createdAt: '2024-01-18T16:45:00Z' },
  { id: '7', type: 'email', title: 'Email Campaign Sent', description: 'Free Estimate Follow-Up sent to 45 recipients', severity: 'info', createdAt: '2024-01-18T10:00:00Z' },
  { id: '8', type: 'content', title: 'Blog Post Published', description: '"5 Signs Your Driveway Needs Replacement" live', severity: 'info', createdAt: '2024-01-17T14:00:00Z' },
  { id: '9', type: 'seo', title: 'Backlink Gained', description: 'New link from Tulsa World Business Directory', severity: 'success', createdAt: '2024-01-16T11:00:00Z' },
  { id: '10', type: 'review', title: 'Review Response Needed', description: 'Negative Yelp review - requires attention', severity: 'error', createdAt: '2024-01-15T16:00:00Z' },
]
