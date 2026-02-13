import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(request: Request) {
  try {
    const { type, data } = await request.json();
    const zai = await ZAI.create();

    switch (type) {
      case 'social-post': {
        const platformPrompts: Record<string, string> = {
          facebook: `Write an engaging Facebook post for TulsaCrete. Topic: ${data.topic}. 
            Include call-to-action with phone (918) 520-3823. Keep under 280 characters.
            Make it professional but friendly. Include relevant emoji.`,
          instagram: `Write an Instagram caption for TulsaCrete concrete contractor. 
            Topic: ${data.topic}. Include 5-10 relevant hashtags. Make it visually descriptive.
            Under 200 characters main caption. Use line breaks for readability.`,
          twitter: `Write a tweet for TulsaCrete. Topic: ${data.topic}. 
            Must be under 280 characters. Include hashtag. Make it punchy.`,
          linkedin: `Write a LinkedIn post for TulsaCrete concrete contractor.
            Topic: ${data.topic}. Professional tone. Include industry insight.
            Under 300 characters. Focus on expertise and quality.`,
          tiktok: `Write a TikTok video description. Topic: ${data.topic}.
            Under 150 characters. Include trending hashtags. Make it fun.`
        };

        const completion = await zai.chat.completions.create({
          messages: [
            { role: 'system', content: 'You are a social media content creator for a concrete contractor.' },
            { role: 'user', content: platformPrompts[data.platform] || platformPrompts.facebook }
          ]
        });

        return NextResponse.json({ 
          content: completion.choices[0]?.message?.content,
          platform: data.platform 
        });
      }

      case 'blog-post': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are a professional content writer for TulsaCrete, a concrete contractor in Tulsa, Oklahoma with 50+ years combined experience. Write comprehensive, SEO-optimized blog posts.`
            },
            {
              role: 'user',
              content: `Write a blog post: "${data.title}"
              
Keywords: ${data.keywords?.join(', ') || 'concrete contractor Tulsa'}
Word count: ${data.wordCount || 1200}

Include:
- Engaging introduction with hook
- H2 and H3 headings
- Practical tips
- Local Tulsa references
- Statistics where relevant
- Call-to-action with phone (918) 520-3823
- Mention free estimates`
            }
          ]
        });

        return NextResponse.json({ content: completion.choices[0]?.message?.content });
      }

      case 'ad-copy': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are a digital advertising copywriter specializing in home services. Write compelling ad copy that drives conversions.`
            },
            {
              role: 'user',
              content: `Write ${data.platform || 'Google Ads'} copy for: ${data.service}
              
USP:
- 50+ years experience
- 4000 PSI concrete (33% stronger)
- Free estimates
- Licensed & insured

Target: ${data.audience || 'Tulsa homeowners'}

Provide:
- 3 headline options (30 chars max each)
- 2 description options (90 chars max each)
- Call-to-action`
            }
          ]
        });

        return NextResponse.json({ adCopy: completion.choices[0]?.message?.content });
      }

      case 'review-response': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are a customer service representative for TulsaCrete. Write professional, personalized review responses that thank customers and address specific feedback.`
            },
            {
              role: 'user',
              content: `Write a response for this ${data.rating}-star review:
              
"${data.review}"

${data.rating <= 3 ? 'Address the concerns professionally and offer to make things right.' : 'Thank them and invite them to use us again.'}

Keep under 100 words. Be genuine and personal.`
            }
          ]
        });

        return NextResponse.json({ response: completion.choices[0]?.message?.content });
      }

      case 'meta-description': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are an SEO specialist. Write compelling meta descriptions under 160 characters that include keywords and drive clicks.`
            },
            {
              role: 'user',
              content: `Write a meta description for:
              
Page: ${data.page}
Keyword: ${data.keyword}

Requirements:
- Under 160 characters
- Include target keyword
- Include call-to-action
- Mention TulsaCrete or concrete service`
            }
          ]
        });

        return NextResponse.json({ metaDescription: completion.choices[0]?.message?.content });
      }

      case 'email-template': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are an email marketing specialist for TulsaCrete concrete contractor. Write compelling emails that drive action.`
            },
            {
              role: 'user',
              content: `Write an email: ${data.purpose}
              
Type: ${data.emailType || 'promotional'}
Audience: ${data.audience || 'Tulsa homeowners'}
Goal: ${data.goal || 'Generate leads'}

Include:
- 3 subject line options
- Preview text
- Email body with personalization placeholders
- Clear call-to-action
- Contact: (918) 520-3823, tulsacrete.com`
            }
          ]
        });

        return NextResponse.json({ email: completion.choices[0]?.message?.content });
      }

      case 'faq-answer': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are a concrete expert at TulsaCrete. Provide accurate, helpful answers to customer questions while encouraging them to contact for personalized estimates.`
            },
            {
              role: 'user',
              content: `Answer this question: "${data.question}"
              
Provide:
- Clear, accurate answer (100-200 words)
- Practical advice when applicable
- Recommendation to call (918) 520-3823 for specific quote
- Mention free estimates`
            }
          ]
        });

        return NextResponse.json({ answer: completion.choices[0]?.message?.content });
      }

      case 'landing-page': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are a conversion copywriter for home service businesses. Write landing page copy that converts visitors into leads.`
            },
            {
              role: 'user',
              content: `Write landing page copy for: ${data.service}
              
Target: ${data.audience || 'Tulsa homeowners'}
Location: Tulsa, Oklahoma

Include:
- Headline (benefit-focused)
- Subheadline
- 3 key benefits
- Service details
- Trust signals
- Testimonial placeholder
- FAQ section (3 questions)
- Call-to-action
- Contact: (918) 520-3823`
            }
          ]
        });

        return NextResponse.json({ landingPage: completion.choices[0]?.message?.content });
      }

      case 'hashtags': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are a hashtag strategist for home improvement businesses. Generate relevant, high-performing hashtags.`
            },
            {
              role: 'user',
              content: `Generate 15 hashtags for a concrete contractor post about: ${data.topic}

Mix of:
- Location tags (Tulsa, Oklahoma)
- Industry tags (concrete, construction)
- Service tags (driveway, patio)
- Niche tags (stamped concrete, decorative)

Format: Just the hashtags, one per line, with # symbol`
            }
          ]
        });

        return NextResponse.json({ hashtags: completion.choices[0]?.message?.content });
      }

      case 'content-calendar': {
        const completion = await zai.chat.completions.create({
          messages: [
            {
              role: 'system',
              content: `You are a content strategist for a concrete contractor. Create engaging content calendar ideas.`
            },
            {
              role: 'user',
              content: `Create a 30-day content calendar for TulsaCrete concrete contractor.

Include:
- Mix of content types (educational, promotional, behind-scenes, testimonials)
- Seasonal relevance
- Platform recommendations for each post
- Best posting times
- Engagement-focused content`

            }
          ]
        });

        return NextResponse.json({ calendar: completion.choices[0]?.message?.content });
      }

      default:
        return NextResponse.json({ error: 'Invalid generation type' }, { status: 400 });
    }
  } catch (error) {
    console.error('AI generation error:', error);
    return NextResponse.json({ error: 'Failed to generate content' }, { status: 500 });
  }
}
