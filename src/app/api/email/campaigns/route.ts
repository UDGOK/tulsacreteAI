import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function GET() {
  try {
    const emailData = {
      timestamp: new Date().toISOString(),
      
      campaigns: [
        {
          id: "1",
          name: "Winter Concrete Care Tips",
          subject: "Protect Your Concrete This Winter ❄️",
          status: "sent",
          sentDate: "2025-01-05",
          recipients: 450,
          metrics: {
            openRate: 28.5,
            clickRate: 8.2,
            unsubscribes: 2,
            replies: 12
          }
        },
        {
          id: "2",
          name: "New Year Project Planning",
          subject: "Plan Your 2025 Concrete Projects 🏠",
          status: "sent",
          sentDate: "2025-01-02",
          recipients: 450,
          metrics: {
            openRate: 32.1,
            clickRate: 11.5,
            unsubscribes: 1,
            replies: 18
          }
        },
        {
          id: "3",
          name: "Patio Season Preview",
          subject: "Get Ready for Outdoor Living Season",
          status: "scheduled",
          scheduledDate: "2025-02-15",
          recipients: 480
        }
      ],

      templates: [
        {
          id: "1",
          name: "Estimate Follow-Up",
          type: "transactional",
          purpose: "Follow up after providing estimate",
          variables: ["customer_name", "project_type", "estimate_amount", "valid_until"]
        },
        {
          id: "2",
          name: "Project Completion",
          type: "transactional",
          purpose: "Send after project completion with review request",
          variables: ["customer_name", "project_type", "completion_date", "review_link"]
        },
        {
          id: "3",
          name: "Seasonal Newsletter",
          type: "newsletter",
          purpose: "Monthly newsletter with tips and updates",
          variables: ["subscriber_name", "month", "featured_project"]
        },
        {
          id: "4",
          name: "Promotional Offer",
          type: "promotional",
          purpose: "Special offers and discounts",
          variables: ["subscriber_name", "offer_details", "expiration_date"]
        }
      ],

      lists: [
        { id: "1", name: "Past Customers", count: 285, lastUpdated: "2025-01-10" },
        { id: "2", name: "Estimate Requests", count: 145, lastUpdated: "2025-01-14" },
        { id: "3", name: "Newsletter Subscribers", count: 450, lastUpdated: "2025-01-14" },
        { id: "4", name: "Commercial Leads", count: 32, lastUpdated: "2025-01-08" }
      ],

      performance: {
        avgOpenRate: 29.8,
        avgClickRate: 9.2,
        avgReplyRate: 3.5,
        benchmark: {
          openRate: 22.5,
          clickRate: 4.5,
          industry: "Home Services"
        },
        trend: {
          openRate: "up",
          clickRate: "up",
          replyRate: "stable"
        }
      },

      automationFlows: [
        {
          id: "1",
          name: "Welcome Series",
          status: "active",
          trigger: "New subscriber",
          steps: 3,
          avgCompletion: 78
        },
        {
          id: "2",
          name: "Post-Estimate Nurture",
          status: "active",
          trigger: "Estimate provided",
          steps: 4,
          avgCompletion: 65
        },
        {
          id: "3",
          name: "Review Request",
          status: "active",
          trigger: "Project completed",
          steps: 2,
          avgCompletion: 82
        },
        {
          id: "4",
          name: "Re-engagement",
          status: "paused",
          trigger: "No engagement 60 days",
          steps: 3,
          avgCompletion: 0
        }
      ],

      subjectLinePerformance: {
        topPerforming: [
          { subject: "Your Free Estimate is Ready! 📋", openRate: 42.5 },
          { subject: "See Our Latest Tulsa Projects", openRate: 38.2 },
          { subject: "Plan Your 2025 Concrete Projects 🏠", openRate: 32.1 }
        ],
        recommendations: [
          "Use numbers in subject lines (e.g., '5 Tips...')",
          "Include emojis for higher open rates",
          "Personalize with recipient's name",
          "Create urgency when appropriate",
          "Ask questions to spark curiosity"
        ]
      },

      bestSendTimes: {
        overall: ["Tuesday 10am", "Thursday 2pm", "Saturday 9am"],
        bySegment: {
          "Past Customers": ["Saturday 9am", "Sunday 10am"],
          "Estimate Requests": ["Tuesday 10am", "Wednesday 11am"],
          "Commercial Leads": ["Tuesday 8am", "Thursday 9am"]
        }
      },

      campaignIdeas: [
        {
          name: "Spring Patio Planning",
          type: "promotional",
          audience: "Newsletter Subscribers",
          suggestedDate: "2025-03-01",
          goal: "Generate patio project leads",
          content: "Patio design trends, early booking discount"
        },
        {
          name: "Customer Appreciation",
          type: "newsletter",
          audience: "Past Customers",
          suggestedDate: "2025-02-14",
          goal: "Generate referrals",
          content: "Referral program announcement, Valentine's theme"
        },
        {
          name: "Driveway Damage Assessment",
          type: "educational",
          audience: "All Subscribers",
          suggestedDate: "2025-03-15",
          goal: "Generate repair leads",
          content: "Winter damage checklist, free assessment offer"
        }
      ],

      recommendations: [
        {
          priority: "high",
          action: "Create Post-Project Email Sequence",
          details: "Automated emails after project completion",
          impact: "Could increase review generation by 40%"
        },
        {
          priority: "high",
          action: "Segment by Service Interest",
          details: "Create segments for driveway, patio, commercial interest",
          impact: "Improve relevance and engagement rates"
        },
        {
          priority: "medium",
          action: "A/B Test Subject Lines",
          details: "Test different approaches for better open rates",
          impact: "Could improve open rates by 15-20%"
        },
        {
          priority: "medium",
          action: "Add Drip Campaign for Estimates",
          details: "Automated follow-ups for unconverted estimates",
          impact: "Could convert 10-15% of cold leads"
        }
      ]
    };

    return NextResponse.json(emailData);
  } catch (error) {
    console.error('Email data error:', error);
    return NextResponse.json({ error: 'Failed to fetch email data' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { type, data } = await request.json();
    const zai = await ZAI.create();

    switch (type) {
      case 'generate-email': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are an email marketing copywriter for TulsaCrete, a concrete contractor in Tulsa, OK. Write professional, engaging emails that drive action.`
            },
            {
              role: 'user',
              content: `Write an email for: ${data.purpose}
              
Audience: ${data.audience || 'Homeowners in Tulsa'}
Tone: ${data.tone || 'Professional but friendly'}
Goal: ${data.goal || 'Drive engagement'}

Include:
- Subject line (3 options)
- Preview text
- Email body (with placeholders for personalization)
- Call-to-action
- Contact: (918) 520-3823, tulsacrete.com`
            }
          ]
        });
        return NextResponse.json({ email: completion.choices[0]?.message?.content });
      }

      case 'optimize-subject': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are an email subject line expert. Optimize subject lines for higher open rates while maintaining brand voice.`
            },
            {
              role: 'user',
              content: `Optimize this subject line for a concrete contractor email:
              
Original: "${data.subject}"
Purpose: ${data.purpose}
Audience: ${data.audience}

Provide 5 optimized variations with explanations for why each works.`
            }
          ]
        });
        return NextResponse.json({ suggestions: completion.choices[0]?.message?.content });
      }

      case 'follow-up-sequence': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are an email marketing strategist. Create automated follow-up email sequences that nurture leads without being pushy.`
            },
            {
              role: 'user',
              content: `Create a ${data.steps || 4}-email follow-up sequence for:
              
Scenario: ${data.scenario}
Trigger: ${data.trigger}
Goal: ${data.goal}

For each email provide:
- Day to send (relative to trigger)
- Subject line
- Key message points
- Call-to-action`
            }
          ]
        });
        return NextResponse.json({ sequence: completion.choices[0]?.message?.content });
      }

      default:
        return NextResponse.json({ error: 'Invalid request type' }, { status: 400 });
    }
  } catch (error) {
    console.error('Email generation error:', error);
    return NextResponse.json({ error: 'Failed to generate email content' }, { status: 500 });
  }
}
