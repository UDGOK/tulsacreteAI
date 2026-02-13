// TulsaCrete Marketing Agent - Core Data Types and Constants

export const BUSINESS_INFO = {
  name: "TulsaCrete",
  website: "https://tulsacrete.com",
  phone: "(918) 520-3823",
  email: "info@tulsacrete.com",
  address: "Tulsa, Oklahoma",
  services: [
    "Concrete Driveways",
    "Concrete Patios", 
    "Sidewalks",
    "Demolition",
    "Commercial Concrete",
    "Concrete Repair",
    "Stamped Concrete",
    "Decorative Concrete"
  ],
  usp: [
    "50+ Years Combined Experience",
    "4000 PSI Concrete (33% Stronger)",
    "Free Estimates",
    "Licensed & Insured",
    "Family Owned & Operated"
  ],
  targetKeywords: [
    "concrete contractor Tulsa",
    "driveway installation Tulsa",
    "concrete patio Tulsa",
    "concrete company Tulsa OK",
    "sidewalk contractor Tulsa",
    "stamped concrete Tulsa",
    "concrete repair Tulsa",
    "commercial concrete Tulsa"
  ],
  serviceAreas: [
    "Tulsa",
    "Broken Arrow",
    "Jenks",
    "Bixby",
    "Owasso",
    "Sand Springs",
    "Sapulpa",
    "Claremore"
  ]
};

export const COMPETITORS = [
  { name: "Alpha Concrete", website: "alphaconcreteok.com", strength: "Commercial focus" },
  { name: "Tulsa Concrete Company", website: "tulsaconcretecompany.com", strength: "Price competitive" },
  { name: "Sam The Concrete Man", website: "tulsa.samtheconcreteman.com", strength: "National brand" },
  { name: "Heritage Concrete", website: "heritageconcrete.com", strength: "Family owned" },
  { name: "Concrete Contractor Tulsa OK", website: "concretecontractortulsaok.com", strength: "SEO optimized" }
];

export const SOCIAL_PLATFORMS = [
  { id: "facebook", name: "Facebook", icon: "facebook", color: "#1877F2" },
  { id: "instagram", name: "Instagram", icon: "instagram", color: "#E4405F" },
  { id: "twitter", name: "X (Twitter)", icon: "twitter", color: "#000000" },
  { id: "linkedin", name: "LinkedIn", icon: "linkedin", color: "#0A66C2" },
  { id: "tiktok", name: "TikTok", icon: "tiktok", color: "#000000" },
  { id: "youtube", name: "YouTube", icon: "youtube", color: "#FF0000" },
  { id: "pinterest", name: "Pinterest", icon: "pinterest", color: "#BD081C" }
];

export interface SEOMetric {
  name: string;
  score: number;
  maxScore: number;
  status: "good" | "warning" | "error";
  description: string;
  recommendations: string[];
}

export interface KeywordRanking {
  keyword: string;
  position: number;
  previousPosition: number;
  searchVolume: number;
  difficulty: number;
  url: string;
}

export interface LocalCitation {
  directory: string;
  status: "consistent" | "inconsistent" | "missing";
  url?: string;
  issues?: string[];
}

export interface SocialPost {
  id: string;
  platform: string;
  content: string;
  hashtags: string[];
  scheduledFor?: Date;
  status: "draft" | "scheduled" | "published";
  engagement?: {
    likes: number;
    comments: number;
    shares: number;
  };
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  source: string;
  status: "new" | "contacted" | "qualified" | "converted" | "lost";
  createdAt: Date;
  notes?: string;
}

export interface MarketingMetric {
  label: string;
  value: number;
  change: number;
  trend: "up" | "down" | "stable";
}

export interface ContentIdea {
  id: string;
  title: string;
  type: "blog" | "social" | "email" | "video";
  category: string;
  keywords: string[];
  description: string;
  priority: "high" | "medium" | "low";
}
