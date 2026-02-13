import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function GET() {
  try {
    const competitorsData = {
      timestamp: new Date().toISOString(),
      
      competitors: [
        {
          id: "1",
          name: "Alpha Concrete",
          website: "alphaconcreteok.com",
          location: "Tulsa, OK",
          strength: "Commercial projects",
          weakness: "Limited residential focus",
          
          seo: {
            domainAuthority: 32,
            organicKeywords: 245,
            organicTraffic: 2100,
            backlinks: 89
          },
          
          keywords: [
            { keyword: "commercial concrete Tulsa", position: 2, ourPosition: 15 },
            { keyword: "concrete contractor Tulsa", position: 5, ourPosition: 4 },
            { keyword: "concrete company Oklahoma", position: 3, ourPosition: 8 }
          ],
          
          social: {
            facebook: { followers: 890, engagement: 3.2 },
            instagram: { followers: 450, engagement: 4.1 }
          },
          
          reviews: {
            google: { rating: 4.6, total: 89 },
            yelp: { rating: 4.2, total: 28 }
          },
          
          services: ["Commercial Concrete", "Industrial Projects", "Parking Lots", "Foundations"],
          
          estimatedRevenue: "$2-3M",
          yearsInBusiness: "15+"
        },
        {
          id: "2",
          name: "Tulsa Concrete Company",
          website: "tulsaconcretecompany.com",
          location: "Tulsa, OK",
          strength: "Price competitive",
          weakness: "Quality perception",
          
          seo: {
            domainAuthority: 28,
            organicKeywords: 180,
            organicTraffic: 1600,
            backlinks: 65
          },
          
          keywords: [
            { keyword: "affordable concrete Tulsa", position: 1, ourPosition: 6 },
            { keyword: "concrete contractor Tulsa", position: 6, ourPosition: 4 },
            { keyword: "concrete driveway cost", position: 3, ourPosition: 7 }
          ],
          
          social: {
            facebook: { followers: 1200, engagement: 2.8 },
            instagram: { followers: 320, engagement: 3.5 }
          },
          
          reviews: {
            google: { rating: 4.4, total: 67 },
            yelp: { rating: 4.0, total: 22 }
          },
          
          services: ["Driveways", "Patios", "Walkways", "Repairs"],
          
          estimatedRevenue: "$1.5-2M",
          yearsInBusiness: "10+"
        },
        {
          id: "3",
          name: "Sam The Concrete Man",
          website: "tulsa.samtheconcreteman.com",
          location: "Tulsa, OK (Franchise)",
          strength: "National brand recognition",
          weakness: "Less personalized service",
          
          seo: {
            domainAuthority: 45,
            organicKeywords: 420,
            organicTraffic: 3800,
            backlinks: 250
          },
          
          keywords: [
            { keyword: "concrete contractor near me", position: 1, ourPosition: 2 },
            { keyword: "concrete services Tulsa", position: 2, ourPosition: 5 },
            { keyword: "concrete repair Tulsa", position: 4, ourPosition: 6 }
          ],
          
          social: {
            facebook: { followers: 2500, engagement: 4.5 },
            instagram: { followers: 1100, engagement: 5.2 }
          },
          
          reviews: {
            google: { rating: 4.7, total: 156 },
            yelp: { rating: 4.4, total: 45 }
          },
          
          services: ["Driveways", "Patios", "Foundations", "Flatwork", "Decorative"],
          
          estimatedRevenue: "$3-4M",
          yearsInBusiness: "20+"
        },
        {
          id: "4",
          name: "Heritage Concrete",
          website: "heritageconcrete.com",
          location: "Tulsa, OK",
          strength: "Family-owned reputation",
          weakness: "Limited online presence",
          
          seo: {
            domainAuthority: 22,
            organicKeywords: 95,
            organicTraffic: 800,
            backlinks: 35
          },
          
          keywords: [
            { keyword: "family concrete contractor Tulsa", position: 2, ourPosition: 4 },
            { keyword: "concrete patio Tulsa", position: 8, ourPosition: 3 }
          ],
          
          social: {
            facebook: { followers: 560, engagement: 3.8 },
            instagram: { followers: 0, engagement: 0 }
          },
          
          reviews: {
            google: { rating: 4.8, total: 42 },
            yelp: { rating: 4.5, total: 15 }
          },
          
          services: ["Driveways", "Patios", "Pool Decks", "Outdoor Kitchens"],
          
          estimatedRevenue: "$800K-1.2M",
          yearsInBusiness: "25+"
        }
      ],

      marketPosition: {
        ourRank: 3,
        totalCompetitors: 12,
        marketShare: "8%",
        competitiveAdvantages: [
          "Higher average review rating (4.8 vs 4.5 avg)",
          "Stronger keyword position for 'driveway'",
          "Superior concrete strength (4000 PSI)",
          "50+ years combined experience"
        ],
        competitiveWeaknesses: [
          "Lower domain authority than national chains",
          "Fewer total reviews than some competitors",
          "Less social media presence",
          "Limited commercial project visibility"
        ]
      },

      keywordGaps: [
        { keyword: "affordable concrete Tulsa", competitorPosition: 1, ourPosition: 6, searchVolume: 320, opportunity: "high" },
        { keyword: "concrete driveway cost Tulsa", competitorPosition: 2, ourPosition: 7, searchVolume: 280, opportunity: "high" },
        { keyword: "commercial concrete contractor", competitorPosition: 2, ourPosition: 15, searchVolume: 140, opportunity: "medium" },
        { keyword: "stamped concrete contractors", competitorPosition: 4, ourPosition: 12, searchVolume: 170, opportunity: "medium" }
      ],

      contentGaps: [
        { topic: "Concrete pricing guide", competitors: 3, ourCoverage: "none", opportunity: "high" },
        { topic: "Project gallery/portfolio", competitors: 4, ourCoverage: "partial", opportunity: "high" },
        { topic: "Customer testimonials", competitors: 3, ourCoverage: "partial", opportunity: "medium" },
        { topic: "Commercial case studies", competitors: 2, ourCoverage: "none", opportunity: "medium" }
      ],

      socialComparison: {
        facebook: { ourFollowers: 1245, avgCompetitor: 1288, position: 3 },
        instagram: { ourFollowers: 892, avgCompetitor: 467, position: 2 },
        linkedin: { ourFollowers: 234, avgCompetitor: 0, position: 1 }
      },

      reviewComparison: {
        ourRating: 4.8,
        avgCompetitorRating: 4.5,
        ourReviewCount: 127,
        avgCompetitorReviews: 88,
        responseRate: { ours: 92, avgCompetitor: 65 }
      },

      strategies: [
        {
          competitor: "Sam The Concrete Man",
          strategy: "Differentiate on personalized service and local ownership",
          actions: ["Emphasize family-owned in marketing", "Highlight faster response times", "Showcase custom work"]
        },
        {
          competitor: "Tulsa Concrete Company",
          strategy: "Compete on quality rather than price",
          actions: ["Emphasize 4000 PSI concrete", "Show quality comparisons", "Highlight longer warranty"]
        },
        {
          competitor: "Alpha Concrete",
          strategy: "Expand residential visibility",
          actions: ["Create more residential content", "Target residential keywords", "Showcase patio/driveway work"]
        }
      ],

      recommendations: [
        {
          priority: "high",
          action: "Create Pricing Guide Content",
          reason: "Competitors ranking for pricing-related keywords",
          expectedImpact: "Capture 280+ monthly searches for driveway cost queries"
        },
        {
          priority: "high",
          action: "Expand Project Portfolio",
          reason: "Competitors have more comprehensive galleries",
          expectedImpact: "Increase engagement and conversion rates by 15%"
        },
        {
          priority: "medium",
          action: "Increase Review Velocity",
          reason: "National competitor has 156 reviews vs our 127",
          expectedImpact: "Improve local search visibility"
        },
        {
          priority: "medium",
          action: "Target Commercial Keywords",
          reason: "Low competition in commercial segment",
          expectedImpact: "Capture higher-value commercial projects"
        }
      ]
    };

    return NextResponse.json(competitorsData);
  } catch (error) {
    console.error('Competitors analysis error:', error);
    return NextResponse.json({ error: 'Failed to analyze competitors' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { competitor, analysisType } = await request.json();
    const zai = await ZAI.create();

    if (analysisType === 'deep-analysis') {
      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `You are a competitive intelligence analyst for a concrete contractor business. Provide strategic insights based on competitor data.`
          },
          {
            role: 'user',
            content: `Analyze this competitor for TulsaCrete (a concrete contractor in Tulsa, OK):
            
Competitor: ${competitor.name}
Website: ${competitor.website}
Strengths: ${competitor.strength}
Weaknesses: ${competitor.weakness}

Provide:
1. Competitive threat assessment (1-10)
2. Key differentiators we should emphasize
3. Opportunities they're missing
4. Recommended counter-strategies
5. Keywords we should target to compete`
          }
        ]
      });

      return NextResponse.json({ analysis: completion.choices[0]?.message?.content });
    }

    return NextResponse.json({ error: 'Invalid analysis type' }, { status: 400 });
  } catch (error) {
    console.error('Competitor analysis error:', error);
    return NextResponse.json({ error: 'Failed to analyze competitor' }, { status: 500 });
  }
}
