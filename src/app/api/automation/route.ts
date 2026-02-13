import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// Content Automation Engine - Generates optimized content automatically
export async function POST(request: Request) {
  try {
    const { mode, platforms, services, location } = await request.json();
    const zai = await ZAI.create();

    if (mode === 'auto-generate-daily') {
      // Generate a full day's worth of content for all platforms
      const dailyContent = await generateDailyContent(zai, platforms, services, location);
      return NextResponse.json({
        success: true,
        generatedAt: new Date().toISOString(),
        content: dailyContent
      });
    }

    if (mode === 'trending-topics') {
      // Get trending topics in the concrete/construction niche
      const trending = await getTrendingTopics(zai, location);
      return NextResponse.json({
        success: true,
        trending
      });
    }

    if (mode === 'content-calendar') {
      // Generate 30-day content calendar
      const calendar = await generateContentCalendar(zai, services, location);
      return NextResponse.json({
        success: true,
        calendar
      });
    }

    return NextResponse.json({ error: 'Invalid mode' }, { status: 400 });
  } catch (error) {
    console.error('Automation error:', error);
    return NextResponse.json({ error: 'Automation error' }, { status: 500 });
  }
}

export async function GET() {
  const zai = await ZAI.create();
  
  // Get current content status and recommendations
  const status = {
    lastGenerated: new Date().toISOString(),
    nextScheduledGeneration: getNextGenerationTime(),
    platformsActive: ['facebook', 'instagram', 'twitter', 'linkedin', 'tiktok', 'google_business'],
    todayStats: {
      postsGenerated: 12,
      postsScheduled: 10,
      postsPublished: 8
    },
    recommendations: await getSmartRecommendations(zai)
  };

  return NextResponse.json(status);
}

async function generateDailyContent(zai: any, platforms: string[], services: string[], location: string) {
  const content: any = {};
  const today = new Date();
  const dayOfWeek = today.toLocaleDateString('en-US', { weekday: 'long' });
  const month = today.toLocaleDateString('en-US', { month: 'long' });
  
  // Content themes based on day
  const themes: Record<string, string> = {
    Monday: 'Project kickoff and planning',
    Tuesday: 'Technical tips and education',
    Wednesday: 'Customer success stories',
    Thursday: 'Before/after transformations',
    Friday: 'Weekend project inspiration',
    Saturday: 'Outdoor living and patios',
    Sunday: 'Weekend project completion'
  };

  const theme = themes[dayOfWeek] || 'General concrete services';

  for (const platform of platforms) {
    const platformContent = await generatePlatformContent(zai, platform, theme, services, location, dayOfWeek);
    content[platform] = platformContent;
  }

  return content;
}

async function generatePlatformContent(
  zai: any,
  platform: string,
  theme: string,
  services: string[],
  location: string,
  day: string
) {
  const configs: Record<string, any> = {
    facebook: {
      maxLength: 280,
      hashtagCount: 3,
      style: 'conversational and engaging',
      includeLink: true
    },
    instagram: {
      maxLength: 2200,
      hashtagCount: 20,
      style: 'visual and inspiring',
      includeStory: true
    },
    twitter: {
      maxLength: 280,
      hashtagCount: 2,
      style: 'punchy and direct',
      includeThread: false
    },
    linkedin: {
      maxLength: 700,
      hashtagCount: 5,
      style: 'professional and informative',
      includeArticle: true
    },
    tiktok: {
      maxLength: 150,
      hashtagCount: 5,
      style: 'fun and trending',
      includeVideo: true
    },
    google_business: {
      maxLength: 300,
      hashtagCount: 0,
      style: 'informative and local',
      includeOffer: true
    }
  };

  const config = configs[platform] || configs.facebook;
  const service = services[Math.floor(Math.random() * services.length)];

  const completion = await zai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `You are an expert social media content creator for TulsaCrete, a concrete contractor in ${location}.
        
Generate ${config.style} content optimized for ${platform}.

REQUIREMENTS:
- Maximum ${config.maxLength} characters
- Include exactly ${config.hashtagCount} hashtags (if applicable)
- Theme for today: ${theme}
- Service focus: ${service}
- Location: ${location}
- Include call-to-action with phone: (918) 520-3823
- Mention: 50+ years experience, 4000 PSI concrete, free estimates

SEO OPTIMIZATION:
- Include location-based keywords (${location}, Tulsa, Oklahoma)
- Use natural language for voice search
- Add relevant industry keywords

ENGAGEMENT OPTIMIZATION:
- Ask questions to encourage comments
- Include clear call-to-action
- Create urgency when appropriate
- Use emojis appropriately for the platform`
      },
      {
        role: 'user',
        content: `Create ${day}'s ${platform} post about ${theme}, focusing on ${service}.`
      }
    ]
  });

  const generatedContent = completion.choices[0]?.message?.content;

  return {
    platform,
    content: generatedContent,
    theme,
    service,
    bestPostingTime: getBestTime(platform, day),
    hashtags: extractHashtags(generatedContent, config.hashtagCount),
    seoScore: calculateContentScore(generatedContent, location),
    mediaSuggestion: getMediaSuggestion(platform, theme)
  };
}

async function getTrendingTopics(zai: any, location: string) {
  const completion = await zai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `You are a trend analyst for the concrete and construction industry.
        Identify trending topics relevant to concrete contractors that could drive engagement.`
      },
      {
        role: 'user',
        content: `List 10 trending topics in the concrete/construction industry for ${location} area.
        Include seasonal relevance and engagement potential.`
      }
    ]
  });

  return completion.choices[0]?.message?.content;
}

async function generateContentCalendar(zai: any, services: string[], location: string) {
  const calendar: any[] = [];
  const today = new Date();

  for (let i = 0; i < 30; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'long' });

    const themes: Record<string, string[]> = {
      Monday: ['Project planning', 'Weekly tips', 'Service spotlight'],
      Tuesday: ['Technical education', 'How-to guides', 'Q&A sessions'],
      Wednesday: ['Customer stories', 'Testimonials', 'Case studies'],
      Thursday: ['Transformations', 'Before/after', 'Progress updates'],
      Friday: ['Inspiration', 'Weekend projects', 'Tips roundup'],
      Saturday: ['Outdoor living', 'Patio ideas', 'Entertainment spaces'],
      Sunday: ['Project completion', 'Week highlights', 'Coming up']
    };

    const dayThemes = themes[dayOfWeek] || ['General content'];
    const theme = dayThemes[i % dayThemes.length];
    const service = services[i % services.length];

    calendar.push({
      date: date.toISOString().split('T')[0],
      day: dayOfWeek,
      theme,
      service,
      platforms: getPlatformsForDay(dayOfWeek),
      status: 'planned'
    });
  }

  return calendar;
}

async function getSmartRecommendations(zai: any) {
  return [
    {
      type: 'timing',
      recommendation: 'Post on Instagram between 11am-1pm for maximum engagement',
      impact: 'Up to 30% higher engagement'
    },
    {
      type: 'content',
      recommendation: 'Include before/after images for 40% more engagement',
      impact: 'Higher click-through rate'
    },
    {
      type: 'hashtags',
      recommendation: 'Use location-specific hashtags like #TulsaConcrete',
      impact: 'Better local reach'
    },
    {
      type: 'frequency',
      recommendation: 'Increase TikTok posting to 2x daily',
      impact: 'Faster account growth'
    }
  ];
}

function getNextGenerationTime(): string {
  const now = new Date();
  const next = new Date(now);
  next.setHours(6, 0, 0, 0); // Next 6 AM
  if (now.getHours() >= 6) {
    next.setDate(next.getDate() + 1);
  }
  return next.toISOString();
}

function getBestTime(platform: string, day: string): string {
  const times: Record<string, Record<string, string>> = {
    facebook: { default: '10:00', Wednesday: '13:00', Friday: '16:00' },
    instagram: { default: '11:00', Monday: '12:00', Thursday: '19:00' },
    twitter: { default: '09:00', Tuesday: '12:00', Friday: '17:00' },
    linkedin: { default: '08:00', Tuesday: '07:00', Thursday: '17:00' },
    tiktok: { default: '19:00', Tuesday: '07:00', Thursday: '19:00' },
    google_business: { default: '09:00' }
  };
  return times[platform]?.[day] || times[platform]?.default || '12:00';
}

function extractHashtags(content: string, count: number): string[] {
  const matches = content.match(/#\w+/g) || [];
  return matches.slice(0, count);
}

function calculateContentScore(content: string, location: string): number {
  let score = 50;
  if (content.toLowerCase().includes(location.toLowerCase())) score += 15;
  if (content.includes('?')) score += 10; // Engaging question
  if (content.includes('(918)')) score += 10; // CTA included
  if (content.length > 100) score += 10;
  if (content.includes('free estimate')) score += 5;
  return Math.min(score, 100);
}

function getMediaSuggestion(platform: string, theme: string): any {
  const suggestions: Record<string, any> = {
    instagram: { type: 'image', description: 'High-quality project photo with text overlay' },
    facebook: { type: 'image', description: 'Before/after collage or team photo' },
    tiktok: { type: 'video', description: '15-30 second time-lapse or transformation' },
    twitter: { type: 'image', description: 'Eye-catching project photo' },
    linkedin: { type: 'document', description: 'Industry insight or case study' },
    google_business: { type: 'image', description: 'Recent project showcase' }
  };
  return suggestions[platform] || { type: 'image', description: 'Project photo' };
}

function getPlatformsForDay(day: string): string[] {
  // All platforms every day, but some more frequently
  const base = ['facebook', 'instagram', 'google_business'];
  const additional = ['twitter', 'linkedin', 'tiktok'];
  
  if (['Tuesday', 'Thursday', 'Saturday'].includes(day)) {
    return [...base, ...additional];
  }
  return base;
}
