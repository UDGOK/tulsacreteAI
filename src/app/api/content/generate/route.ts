import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function GET() {
  try {
    const contentData = {
      timestamp: new Date().toISOString(),
      
      blogTopics: [
        {
          id: "1",
          title: "5 Signs Your Driveway Needs Replacement",
          type: "blog",
          category: "Educational",
          keywords: ["driveway replacement Tulsa", "concrete damage signs"],
          description: "Help homeowners identify when it's time for a new driveway",
          priority: "high",
          estimatedWords: 1200
        },
        {
          id: "2",
          title: "Stamped Concrete vs. Pavers: Which is Better for Tulsa Patios?",
          type: "blog",
          category: "Comparison",
          keywords: ["stamped concrete Tulsa", "patio pavers Oklahoma"],
          description: "Compare costs, durability, and aesthetics for local homeowners",
          priority: "high",
          estimatedWords: 1500
        },
        {
          id: "3",
          title: "Why 4000 PSI Concrete Matters for Your Tulsa Driveway",
          type: "blog",
          category: "Educational",
          keywords: ["4000 PSI concrete", "concrete strength driveway"],
          description: "Explain the importance of concrete strength in Oklahoma weather",
          priority: "medium",
          estimatedWords: 900
        },
        {
          id: "4",
          title: "Winter Concrete Care: Protecting Your Tulsa Investment",
          type: "blog",
          category: "Seasonal",
          keywords: ["concrete winter care", "Tulsa concrete maintenance"],
          description: "Seasonal tips for maintaining concrete during Oklahoma winters",
          priority: "medium",
          estimatedWords: 800
        },
        {
          id: "5",
          title: "The Complete Guide to Concrete Patios in Tulsa",
          type: "blog",
          category: "Guide",
          keywords: ["concrete patio Tulsa", "patio installation cost"],
          description: "Comprehensive guide covering design, cost, and installation",
          priority: "high",
          estimatedWords: 2000
        }
      ],

      contentPerformance: {
        totalPosts: 12,
        avgViews: 450,
        topPerforming: [
          { title: "Understanding Concrete PSI", views: 1240, shares: 45 },
          { title: "Tulsa Concrete Prices Guide", views: 980, shares: 32 },
          { title: "Stamped Concrete Ideas", views: 875, shares: 28 }
        ],
        engagement: {
          avgTimeOnPage: "2:45",
          bounceRate: 42,
          avgShares: 12
        }
      },

      faqIdeas: [
        { question: "How much does a concrete driveway cost in Tulsa?", searchVolume: 320 },
        { question: "How long does concrete take to cure?", searchVolume: 280 },
        { question: "Can you pour concrete in winter in Oklahoma?", searchVolume: 150 },
        { question: "What is the best concrete for driveways?", searchVolume: 240 },
        { question: "How long does a concrete driveway last?", searchVolume: 190 }
      ],

      contentGaps: [
        { topic: "Commercial concrete services", competitors: 8, opportunity: "high" },
        { topic: "Concrete removal/demolition", competitors: 5, opportunity: "high" },
        { topic: "Decorative concrete options", competitors: 6, opportunity: "medium" },
        { topic: "Concrete sealing and maintenance", competitors: 4, opportunity: "high" }
      ],

      seasonalContent: [
        { season: "Spring", ideas: ["Patio planning guide", "Outdoor living trends", "Spring concrete maintenance"] },
        { season: "Summer", ideas: ["Pool deck installations", "Outdoor entertaining spaces", "Summer concrete care"] },
        { season: "Fall", ideas: ["Preparing concrete for winter", "Fall maintenance tips", "Year-end project planning"] },
        { season: "Winter", ideas: ["Winter concrete protection", "Indoor project ideas", "Planning for spring projects"] }
      ],

      recommendations: [
        {
          priority: "high",
          action: "Publish Weekly Blog Posts",
          details: "Consistent content improves SEO and establishes authority",
          topics: ["Service guides", "Project showcases", "Educational content"]
        },
        {
          priority: "high",
          action: "Create Service-Specific Landing Pages",
          details: "Individual pages for each service improve keyword targeting",
          pages: ["Stamped concrete", "Commercial services", "Concrete repair"]
        },
        {
          priority: "medium",
          action: "Add Project Case Studies",
          details: "Detailed case studies build trust and showcase expertise",
          format: "Before/after photos with project details"
        },
        {
          priority: "medium",
          action: "Develop FAQ Section",
          details: "Answer common questions to capture featured snippets",
          questions: ["Cost estimates", "Timeline expectations", "Material options"]
        }
      ]
    };

    return NextResponse.json(contentData);
  } catch (error) {
    console.error('Content data error:', error);
    return NextResponse.json({ error: 'Failed to fetch content data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { type, data } = await request.json();
    const zai = await ZAI.create();

    switch (type) {
      case 'blog-outline': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are an SEO content strategist for a concrete contractor. Create detailed blog outlines that include SEO elements, target keywords, and engaging structure.`
            },
            {
              role: 'user',
              content: `Create a blog outline for: "${data.title}"
              
Target keywords: ${data.keywords?.join(', ') || 'concrete contractor Tulsa'}
Target audience: Tulsa homeowners
Goal: ${data.goal || 'Drive leads and establish authority'}

Include:
1. Meta title and description
2. H2 headings with SEO keywords
3. Key points for each section
4. Internal linking opportunities
5. Call-to-action suggestions`
            }
          ]
        });
        return NextResponse.json({ outline: completion.choices[0]?.message?.content });
      }

      case 'blog-full': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are a professional content writer for TulsaCrete, a concrete contractor in Tulsa, Oklahoma with 50+ years experience. Write engaging, informative blog posts that establish authority and drive leads. Include local references to Tulsa and surrounding areas.`
            },
            {
              role: 'user',
              content: `Write a complete blog post: "${data.title}"
              
Target keywords: ${data.keywords?.join(', ') || 'concrete contractor Tulsa'}
Word count: ${data.wordCount || 1200} words

Requirements:
- Engaging introduction with hook
- Well-structured H2 and H3 headings
- Practical tips and advice
- Local Tulsa context where relevant
- Include statistics or data points
- End with call-to-action
- Include phone number (918) 520-3823
- Mention free estimates`
            }
          ]
        });
        return NextResponse.json({ content: completion.choices[0]?.message?.content });
      }

      case 'social-content': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are a social media manager for a concrete contractor. Create engaging social media content that drives engagement and leads.`
            },
            {
              role: 'user',
              content: `Create ${data.platform} content about: "${data.topic}"
              
Tone: Professional but friendly
Include: Call-to-action with phone (918) 520-3823
${data.platform === 'instagram' ? 'Add relevant hashtags' : ''}`
            }
          ]
        });
        return NextResponse.json({ content: completion.choices[0]?.message?.content });
      }

      case 'email-content': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are an email marketing specialist for TulsaCrete concrete contractor. Write compelling emails that nurture leads and drive conversions.`
            },
            {
              role: 'user',
              content: `Write an email for: "${data.purpose}"
              
Type: ${data.emailType || 'promotional'}
Audience: ${data.audience || 'Tulsa homeowners'}
Goal: ${data.goal || 'Drive estimates'}

Include:
- Compelling subject line
- Preview text
- Personalized greeting
- Clear value proposition
- Call-to-action
- Contact information: (918) 520-3823, tulsacrete.com`
            }
          ]
        });
        return NextResponse.json({ email: completion.choices[0]?.message?.content });
      }

      case 'ad-copy': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are a digital advertising copywriter for a concrete contractor. Write compelling ad copy that drives clicks and conversions. Focus on unique selling propositions and urgency.`
            },
            {
              role: 'user',
              content: `Write ${data.platform || 'Google Ads'} copy for: "${data.service}"
              
Unique selling points:
- 50+ years experience
- 4000 PSI concrete (33% stronger)
- Free estimates
- Licensed & insured

Target: ${data.audience || 'Tulsa homeowners'}
Goal: Drive estimate requests

Include headlines (3 options), descriptions (2 options), and call-to-action.`
            }
          ]
        });
        return NextResponse.json({ adCopy: completion.choices[0]?.message?.content });
      }

      case 'meta-description': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are an SEO specialist. Write compelling meta descriptions under 160 characters that include target keywords and drive clicks.`
            },
            {
              role: 'user',
              content: `Write a meta description for:
              
Page: ${data.page}
Target keyword: ${data.keyword}
Business: TulsaCrete concrete contractor in Tulsa, OK

Include: Key benefit and call-to-action`
            }
          ]
        });
        return NextResponse.json({ metaDescription: completion.choices[0]?.message?.content });
      }

      case 'faq': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are a concrete expert at TulsaCrete. Answer customer questions accurately and helpfully, encouraging them to contact for personalized estimates.`
            },
            {
              role: 'user',
              content: `Answer this frequently asked question: "${data.question}"
              
Include:
- Clear, accurate answer
- Local context for Tulsa when relevant
- Recommendation to call (918) 520-3823 for personalized quote`
            }
          ]
        });
        return NextResponse.json({ answer: completion.choices[0]?.message?.content });
      }

      default:
        return NextResponse.json({ error: 'Invalid request type' }, { status: 400 });
    }
  } catch (error) {
    console.error('Content generation error:', error);
    return NextResponse.json({ error: 'Failed to generate content' }, { status: 500 });
  }
}
