import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// Multi-Engine SEO Optimizer for Google, Bing, Yahoo, and AI Search Engines
export async function POST(request: Request) {
  try {
    const { content, type, keywords, location } = await request.json();
    const zai = await ZAI.create();

    // Comprehensive SEO analysis and optimization
    const optimization = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are the world's most advanced SEO optimization engine. Optimize content for ALL search engines and AI platforms:

GOOGLE OPTIMIZATION:
- E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness)
- Core Web Vitals considerations
- Mobile-first indexing
- Semantic search with NLP
- BERT and MUM algorithm alignment
- Featured snippet optimization
- Knowledge panel eligibility
- Local pack optimization

BING OPTIMIZATION:
- Exact keyword matching (Bing values this more than Google)
- Social signals integration
- Multimedia content preferences
- Longer meta descriptions (up to 160 chars)
- Clear site structure
- Backlink quality focus

YAHOO OPTIMIZATION:
- Powered by Bing - follow Bing guidelines
- Strong emphasis on on-page SEO
- Clean URL structures
- XML sitemap importance

AI SEARCH ENGINES (ChatGPT, Perplexity, Claude, etc.):
- Structured data and schema markup
- Clear, factual information
- Question-answer format optimization
- Knowledge graph optimization
- Entity recognition and linking
- Contextual relevance
- Citation-worthy content`
        },
        {
          role: 'user',
          content: `Optimize this ${type} content for maximum visibility across ALL search engines and AI platforms:

CONTENT: ${content}

TARGET KEYWORDS: ${keywords?.join(', ') || 'concrete contractor Tulsa'}
LOCATION: ${location || 'Tulsa, Oklahoma'}

Provide optimized content with all SEO elements.`
        }
      ]
    });

    return NextResponse.json({
      success: true,
      optimizedContent: optimization.choices[0]?.message?.content,
      score: calculateSEOScore(content, keywords),
      recommendations: generateRecommendations(content, keywords, location)
    });
  } catch (error) {
    console.error('SEO optimization error:', error);
    return NextResponse.json({ error: 'Failed to optimize content' }, { status: 500 });
  }
}

function calculateSEOScore(content: string, keywords: string[]): number {
  let score = 50;
  if (keywords) {
    keywords.forEach(keyword => {
      if (content.toLowerCase().includes(keyword.toLowerCase())) score += 5;
    });
  }
  if (content.length > 300) score += 10;
  if (content.length > 600) score += 5;
  if (content.includes('?')) score += 5;
  return Math.min(score, 100);
}

function generateRecommendations(content: string, keywords: string[], location: string): string[] {
  const recommendations: string[] = [];
  if (!keywords || keywords.length === 0) recommendations.push('Add target keywords');
  if (content.length < 300) recommendations.push('Increase content length');
  if (!content.includes('?')) recommendations.push('Add questions for featured snippets');
  if (location && !content.includes(location)) recommendations.push(`Include "${location}" for local SEO`);
  recommendations.push('Add Schema.org structured data');
  recommendations.push('Optimize images with descriptive alt text');
  return recommendations;
}

export async function GET() {
  return NextResponse.json({
    engines: {
      google: { name: 'Google', algorithm: 'BERT, MUM, RankBrain', metaTitleLength: 60, metaDescLength: 155 },
      bing: { name: 'Bing', algorithm: 'Satori', metaTitleLength: 60, metaDescLength: 160 },
      yahoo: { name: 'Yahoo', algorithm: 'Bing-powered', metaTitleLength: 60, metaDescLength: 160 },
      aiEngines: { name: 'AI Search', algorithm: 'LLM-based', metaTitleLength: 60, metaDescLength: 155 }
    }
  });
}
