import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function GET() {
  try {
    const geoAnalysis = {
      timestamp: new Date().toISOString(),
      overallScore: 72,
      
      googleBusinessProfile: {
        claimed: true,
        verified: true,
        score: 85,
        metrics: [
          { name: "Profile Completion", value: 90, status: "good" },
          { name: "Photos", value: 24, status: "good" },
          { name: "Posts (Last 30 Days)", value: 3, status: "warning", recommendation: "Post weekly for better visibility" },
          { name: "Q&A Section", value: 5, status: "good" },
          { name: "Products/Services", value: 8, status: "good" }
        ],
        recommendations: [
          "Add more before/after project photos",
          "Respond to all reviews within 24 hours",
          "Post weekly updates about projects",
          "Add service area descriptions",
          "Include special offers in posts"
        ]
      },

      localRankings: {
        mapPack: [
          { keyword: "concrete contractor near me", position: 2, previousPosition: 3 },
          { keyword: "driveway contractor Tulsa", position: 1, previousPosition: 1 },
          { keyword: "concrete patio installers Tulsa", position: 3, previousPosition: 4 },
          { keyword: "concrete company Tulsa", position: 2, previousPosition: 2 }
        ],
        organicLocal: [
          { keyword: "best concrete contractor Tulsa", position: 5, previousPosition: 7 },
          { keyword: "affordable concrete work Tulsa", position: 4, previousPosition: 4 },
          { keyword: "concrete driveway replacement Tulsa", position: 3, previousPosition: 5 }
        ]
      },

      citations: {
        total: 45,
        consistent: 38,
        inconsistent: 4,
        missing: 3,
        score: 84,
        listings: [
          { directory: "Google Business Profile", status: "consistent", url: "https://business.google.com/tulsacrete" },
          { directory: "Yelp", status: "consistent", url: "https://yelp.com/biz/tulsacrete" },
          { directory: "Better Business Bureau", status: "consistent", url: "https://bbb.org/tulsacrete" },
          { directory: "HomeAdvisor", status: "consistent", url: "https://homeadvisor.com/tulsacrete" },
          { directory: "Angi", status: "consistent", url: "https://angi.com/tulsacrete" },
          { directory: "Yellow Pages", status: "consistent", url: "https://yellowpages.com/tulsacrete" },
          { directory: "Thumbtack", status: "inconsistent", issues: ["Phone number mismatch"] },
          { directory: "Facebook", status: "consistent", url: "https://facebook.com/tulsacrete" },
          { directory: "Houzz", status: "missing", issues: ["Not listed"] },
          { directory: "Nextdoor", status: "missing", issues: ["Not claimed"] },
          { directory: "Foursquare", status: "inconsistent", issues: ["Address format mismatch"] }
        ],
        recommendations: [
          "Fix phone number on Thumbtack",
          "Create Houzz business profile",
          "Claim Nextdoor business page",
          "Standardize address format across all directories"
        ]
      },

      reviews: {
        google: { rating: 4.8, total: 127, averagePerMonth: 8 },
        yelp: { rating: 4.5, total: 42, averagePerMonth: 3 },
        facebook: { rating: 4.9, total: 35, averagePerMonth: 2 },
        homeAdvisor: { rating: 4.7, total: 89, averagePerMonth: 5 },
        recentReviews: [
          { platform: "Google", rating: 5, date: "2025-01-12", snippet: "Excellent work on our driveway. Very professional...", responded: true },
          { platform: "Yelp", rating: 5, date: "2025-01-10", snippet: "Best concrete company in Tulsa! They replaced...", responded: false },
          { platform: "Google", rating: 4, date: "2025-01-08", snippet: "Good work but took longer than expected...", responded: true },
          { platform: "HomeAdvisor", rating: 5, date: "2025-01-05", snippet: "Very impressed with the quality...", responded: true }
        ],
        recommendations: [
          "Respond to the unanswered Yelp review",
          "Ask satisfied customers for Google reviews",
          "Create review response templates",
          "Implement automated review request system"
        ]
      },

      serviceAreas: {
        primary: "Tulsa",
        configured: ["Tulsa", "Broken Arrow", "Jenks", "Bixby", "Owasso"],
        recommended: ["Sand Springs", "Sapulpa", "Claremore", "Catoosa", "Glenpool"],
        coverage: {
          population: 850000,
          households: 320000,
          potentialMarketSize: "$45M annually"
        }
      },

      napConsistency: {
        name: { consistent: true, variations: ["TulsaCrete", "Tulsa Crete"] },
        address: { consistent: true, format: "Tulsa, Oklahoma" },
        phone: { consistent: true, primary: "(918) 520-3823" },
        website: { consistent: true, url: "https://tulsacrete.com" }
      },

      competitors: {
        local: [
          { name: "Alpha Concrete", googleRating: 4.6, totalReviews: 89, mapPosition: 3 },
          { name: "Tulsa Concrete Company", googleRating: 4.4, totalReviews: 67, mapPosition: 4 },
          { name: "Sam The Concrete Man", googleRating: 4.7, totalReviews: 156, mapPosition: 5 }
        ],
        competitiveAdvantages: [
          "Higher average rating (4.8 vs 4.5 average)",
          "More 5-star reviews",
          "Better response rate to reviews",
          "Stronger keyword positioning for 'driveway'"
        ],
        areasToImprove: [
          "Increase total review count",
          "Expand service area coverage",
          "More frequent GBP posts"
        ]
      },

      recommendations: [
        {
          priority: "high",
          action: "Respond to Unanswered Reviews",
          details: "1 Yelp review waiting for response",
          impact: "Improves customer trust and engagement"
        },
        {
          priority: "high",
          action: "Create Houzz Profile",
          details: "Missing from major home improvement directory",
          impact: "High-quality backlink and referral source"
        },
        {
          priority: "medium",
          action: "Increase Google Posts Frequency",
          details: "Post at least once per week",
          impact: "Improves map pack visibility"
        },
        {
          priority: "medium",
          action: "Request More Reviews",
          details: "Implement post-project review requests",
          impact: "Improves social proof and rankings"
        },
        {
          priority: "low",
          action: "Expand Service Area",
          details: "Add recommended service areas to GBP",
          impact: "Increases geographic reach"
        }
      ]
    };

    return NextResponse.json(geoAnalysis);
  } catch (error) {
    console.error('GEO Analysis error:', error);
    return NextResponse.json({ error: 'Failed to analyze local SEO' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { type, data } = await request.json();
    const zai = await ZAI.create();

    if (type === 'review-response') {
      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `You are a professional review response writer for TulsaCrete, a concrete contractor in Tulsa, OK. Write professional, personalized responses that thank customers and address their specific feedback. Keep responses under 100 words.`
          },
          {
            role: 'user',
            content: `Write a response for this ${data.rating}-star review: "${data.review}"`
          }
        ]
      });

      return NextResponse.json({ response: completion.choices[0]?.message?.content });
    }

    if (type === 'gbp-post') {
      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: `You are a social media manager for TulsaCrete, a concrete contractor in Tulsa, OK. Write engaging Google Business Profile posts that showcase services, projects, or promotions. Include a call-to-action. Keep under 300 characters.`
          },
          {
            role: 'user',
            content: `Write a GBP post about: ${data.topic}`
          }
        ]
      });

      return NextResponse.json({ post: completion.choices[0]?.message?.content });
    }

    return NextResponse.json({ error: 'Invalid request type' }, { status: 400 });
  } catch (error) {
    console.error('GEO POST error:', error);
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}
