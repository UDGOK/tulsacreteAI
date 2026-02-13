import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function GET() {
  try {
    const socialData = {
      timestamp: new Date().toISOString(),
      
      platforms: {
        facebook: {
          connected: true,
          handle: "@tulsacrete",
          followers: 1245,
          engagement: 4.2,
          posts: 89,
          score: 78,
          metrics: {
            reach: 45000,
            impressions: 78000,
            clicks: 2300,
            shares: 180
          }
        },
        instagram: {
          connected: true,
          handle: "@tulsacrete_concrete",
          followers: 892,
          engagement: 5.8,
          posts: 156,
          score: 82,
          metrics: {
            reach: 32000,
            impressions: 54000,
            saves: 450,
            shares: 120
          }
        },
        twitter: {
          connected: false,
          handle: null,
          followers: 0,
          engagement: 0,
          score: 0,
          recommendation: "Create Twitter/X account for real-time updates and customer service"
        },
        linkedin: {
          connected: true,
          handle: "TulsaCrete",
          followers: 234,
          engagement: 3.1,
          posts: 24,
          score: 65,
          recommendation: "Focus on commercial client outreach and industry networking"
        },
        tiktok: {
          connected: false,
          handle: null,
          followers: 0,
          engagement: 0,
          score: 0,
          recommendation: "Great opportunity for before/after project videos"
        },
        youtube: {
          connected: false,
          handle: null,
          followers: 0,
          videos: 0,
          score: 0,
          recommendation: "Create channel for project showcases and how-to content"
        },
        pinterest: {
          connected: false,
          handle: null,
          followers: 0,
          score: 0,
          recommendation: "Ideal for inspiration boards - patios, driveways, decorative concrete"
        }
      },

      recentPosts: [
        {
          id: "1",
          platform: "facebook",
          content: "Just finished this beautiful stamped concrete patio in Jenks! Our client loves the natural stone look without the maintenance. Call us for your free estimate! (918) 520-3823",
          date: "2025-01-14",
          engagement: { likes: 45, comments: 12, shares: 8 },
          reach: 1250
        },
        {
          id: "2",
          platform: "instagram",
          content: "Before & After: Driveway transformation in Bixby! 🏠 From cracked concrete to a stunning 4000 PSI replacement that'll last for decades.",
          date: "2025-01-12",
          engagement: { likes: 89, comments: 15, shares: 23 },
          reach: 2100
        },
        {
          id: "3",
          platform: "linkedin",
          content: "TulsaCrete recently completed a 15,000 sq ft commercial parking lot project in Tulsa. On time, on budget, with 4000 PSI concrete for maximum durability.",
          date: "2025-01-10",
          engagement: { likes: 23, comments: 5, shares: 8 },
          reach: 890
        }
      ],

      contentCalendar: [
        { date: "2025-01-20", type: "Project Showcase", platform: "all", topic: "Recent driveway replacement", status: "scheduled" },
        { date: "2025-01-22", type: "Educational", platform: "facebook", topic: "Concrete PSI explained", status: "draft" },
        { date: "2025-01-24", type: "Promotional", platform: "all", topic: "Winter concrete care tips", status: "pending" },
        { date: "2025-01-27", type: "Testimonial", platform: "instagram", topic: "Customer review highlight", status: "pending" },
        { date: "2025-01-29", type: "Behind the Scenes", platform: "instagram", topic: "Our team at work", status: "pending" }
      ],

      hashtagPerformance: {
        topPerforming: [
          { tag: "#TulsaConcrete", uses: 45, avgEngagement: 78 },
          { tag: "#ConcreteContractor", uses: 38, avgEngagement: 65 },
          { tag: "#TulsaOklahoma", uses: 32, avgEngagement: 52 },
          { tag: "#DrivewayGoals", uses: 28, avgEngagement: 89 },
          { tag: "#ConcretePatio", uses: 24, avgEngagement: 71 }
        ],
        recommended: [
          "#HomeImprovement",
          "#TulsaHome",
          "#ConstructionTulsa",
          "#OklahomaContractor",
          "#ConcreteWork",
          "#OutdoorLiving",
          "#HomeRenovation",
          "#TulsaBusiness"
        ]
      },

      bestTimes: {
        facebook: ["Tuesday 10am", "Thursday 2pm", "Saturday 9am"],
        instagram: ["Monday 11am", "Wednesday 7pm", "Friday 5pm"],
        linkedin: ["Tuesday 8am", "Wednesday 12pm", "Thursday 5pm"]
      },

      recommendations: [
        {
          platform: "TikTok",
          priority: "high",
          action: "Create Account & Start Posting",
          details: "Short-form video content showing project transformations performs extremely well in the home improvement niche",
          contentIdeas: ["Before/after driveway reveals", "Concrete pouring timelapse", "Common concrete problems explained"]
        },
        {
          platform: "YouTube",
          priority: "high",
          action: "Launch YouTube Channel",
          details: "Video content ranks well in Google search results and builds trust with potential customers",
          contentIdeas: ["Full project walkthroughs", "Customer testimonials", "Educational how-to videos"]
        },
        {
          platform: "Pinterest",
          priority: "medium",
          action: "Create Business Account",
          details: "Pinterest users actively search for home improvement inspiration",
          contentIdeas: ["Patio design ideas", "Driveway inspiration", "Stamped concrete patterns"]
        },
        {
          platform: "Instagram",
          priority: "medium",
          action: "Increase Posting Frequency",
          details: "Post 4-5 times per week for optimal engagement",
          contentIdeas: ["Stories of daily work", "Reels of quick tips", "Carousel posts with project details"]
        },
        {
          platform: "Facebook",
          priority: "low",
          action: "Test Paid Advertising",
          details: "Facebook Ads can target homeowners in Tulsa area effectively",
          budget: "$300-500/month recommended"
        }
      ]
    };

    return NextResponse.json(socialData);
  } catch (error) {
    console.error('Social data error:', error);
    return NextResponse.json({ error: 'Failed to fetch social data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { platform, type, data } = await request.json();
    const zai = await ZAI.create();

    if (type === 'generate-post') {
      const prompts: Record<string, string> = {
        facebook: `Write an engaging Facebook post for TulsaCrete, a concrete contractor in Tulsa, OK. Topic: ${data.topic}. Include a call-to-action with phone number (918) 520-3823. Keep under 280 characters. Make it professional but friendly.`,
        instagram: `Write an Instagram caption for TulsaCrete concrete contractor. Topic: ${data.topic}. Include relevant hashtags. Make it visually descriptive and engaging. Under 200 characters for the main caption.`,
        twitter: `Write a tweet for TulsaCrete concrete contractor. Topic: ${data.topic}. Must be under 280 characters. Include relevant hashtag. Make it punchy and engaging.`,
        linkedin: `Write a professional LinkedIn post for TulsaCrete, a concrete contractor in Tulsa, OK. Topic: ${data.topic}. Focus on expertise, quality, and professionalism. Include industry insights. Under 300 characters.`,
        tiktok: `Write a TikTok video description for TulsaCrete. Topic: ${data.topic}. Include trending hashtags. Make it fun and engaging. Under 150 characters.`
      };

      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are a social media content creator for a concrete contractor business.'
          },
          {
            role: 'user',
            content: prompts[platform] || prompts.facebook
          }
        ]
      });

      return NextResponse.json({
        content: completion.choices[0]?.message?.content,
        platform,
        hashtags: generateHashtags(platform, data.topic)
      });
    }

    if (type === 'generate-hashtags') {
      const completion = await zai.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are a hashtag specialist for home improvement businesses. Generate relevant, high-performing hashtags.'
          },
          {
            role: 'user',
            content: `Generate 10 hashtags for a concrete contractor post about: ${data.topic}. Focus on Tulsa, Oklahoma and concrete-related tags.`
          }
        ]
      });

      return NextResponse.json({
        hashtags: completion.choices[0]?.message?.content
      });
    }

    return NextResponse.json({ error: 'Invalid request type' }, { status: 400 });
  } catch (error) {
    console.error('Social POST error:', error);
    return NextResponse.json({ error: 'Failed to process request' }, { status: 500 });
  }
}

function generateHashtags(platform: string, topic: string): string[] {
  const base = ['#TulsaConcrete', '#ConcreteContractor', '#TulsaOK'];
  const topicTags: Record<string, string[]> = {
    driveway: ['#DrivewayGoals', '#ConcreteDriveway', '#NewDriveway'],
    patio: ['#PatioDesign', '#OutdoorLiving', '#ConcretePatio'],
    commercial: ['#CommercialConcrete', '#TulsaBusiness', '#Construction'],
    repair: ['#ConcreteRepair', '#HomeImprovement', '#TulsaHome']
  };
  
  const topicLower = topic.toLowerCase();
  for (const [key, tags] of Object.entries(topicTags)) {
    if (topicLower.includes(key)) {
      return [...base, ...tags];
    }
  }
  
  return [...base, '#HomeImprovement', '#OklahomaContractor'];
}
