import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

export async function POST(request: Request) {
  try {
    const { 
      topic, 
      platforms = ['all'],
      contentType = 'all',
      includeMedia = true,
      seoOptimized = true,
      geoOptimized = true
    } = await request.json();
    
    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
    }

    const zai = await ZAI.create();
    
    // Generate comprehensive multi-platform content
    const content = await generateMultiPlatformContent(zai, topic, platforms, contentType, seoOptimized, geoOptimized);
    
    return NextResponse.json({
      success: true,
      topic,
      generatedAt: new Date().toISOString(),
      content
    });
  } catch (error) {
    console.error('Content generation error:', error);
    return NextResponse.json({ error: 'Failed to generate content' }, { status: 500 });
  }
}

async function generateMultiPlatformContent(
  zai: any, 
  topic: string, 
  platforms: string[], 
  contentType: string,
  seoOptimized: boolean,
  geoOptimized: boolean
) {
  const results: any = {
    social: {},
    blog: null,
    email: null,
    ad: null,
    video: null,
    audio: null
  };
  
  // Generate social media content for all platforms
  const socialPlatforms = ['facebook', 'instagram', 'twitter', 'linkedin', 'tiktok', 'youtube', 'pinterest'];
  
  for (const platform of socialPlatforms) {
    if (platforms.includes('all') || platforms.includes(platform)) {
      results.social[platform] = await generateSocialContent(zai, topic, platform, seoOptimized, geoOptimized);
    }
  }
  
  // Generate blog content
  if (contentType === 'all' || contentType === 'blog') {
    results.blog = await generateBlogContent(zai, topic, seoOptimized, geoOptimized);
  }
  
  // Generate email content
  if (contentType === 'all' || contentType === 'email') {
    results.email = await generateEmailContent(zai, topic, seoOptimized, geoOptimized);
  }
  
  // Generate ad content
  if (contentType === 'all' || contentType === 'ad') {
    results.ad = await generateAdContent(zai, topic, seoOptimized, geoOptimized);
  }
  
  // Generate video script
  if (contentType === 'all' || contentType === 'video') {
    results.video = await generateVideoScript(zai, topic, seoOptimized, geoOptimized);
  }
  
  // Generate audio script
  if (contentType === 'all' || contentType === 'audio') {
    results.audio = await generateAudioScript(zai, topic, seoOptimized, geoOptimized);
  }
  
  return results;
}

async function generateSocialContent(zai: any, topic: string, platform: string, seoOptimized: boolean, geoOptimized: boolean) {
  const platformConfigs: Record<string, { maxLength: number, hashtagCount: number, style: string }> = {
    facebook: { maxLength: 280, hashtagCount: 3, style: 'friendly and engaging' },
    instagram: { maxLength: 2200, hashtagCount: 15, style: 'visual and inspiring' },
    twitter: { maxLength: 280, hashtagCount: 2, style: 'concise and punchy' },
    linkedin: { maxLength: 700, hashtagCount: 5, style: 'professional and informative' },
    tiktok: { maxLength: 150, hashtagCount: 5, style: 'fun and trending' },
    youtube: { maxLength: 500, hashtagCount: 10, style: 'descriptive and engaging' },
    pinterest: { maxLength: 500, hashtagCount: 8, style: 'inspirational and visual' }
  };
  
  const config = platformConfigs[platform] || platformConfigs.facebook;
  
  const seoInstructions = seoOptimized ? `
    Include keywords: "concrete contractor Tulsa", "Tulsa concrete", "${topic}".
    Make the content searchable and discoverable.` : '';
  
  const geoInstructions = geoOptimized ? `
    Mention Tulsa, Oklahoma area.
    Include local references: Tulsa, Broken Arrow, Jenks, Bixby, Owasso.
    Add location context for local customers.` : '';
  
  const completion = await zai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `You are a social media expert for TulsaCrete, a concrete contractor in Tulsa, OK.
        Create ${config.style} content for ${platform}.
        Keep under ${config.maxLength} characters.
        Include exactly ${config.hashtagCount} relevant hashtags.
        ${seoInstructions}
        ${geoInstructions}
        Always include call-to-action with phone (918) 520-3823.`
      },
      {
        role: 'user',
        content: `Create a ${platform} post about: ${topic}
        
        Key selling points:
        - 50+ years combined experience
        - 4000 PSI concrete (33% stronger)
        - Free estimates
        - Licensed & insured
        
        Make it engaging and shareable.`
      }
    ]
  });
  
  return {
    platform,
    content: completion.choices[0]?.message?.content,
    maxLength: config.maxLength,
    recommendedHashtags: generateHashtags(topic, platform),
    bestPostingTimes: getBestPostingTimes(platform),
    seoMetadata: generateSocialSEO(topic, platform, geoOptimized)
  };
}

async function generateBlogContent(zai: any, topic: string, seoOptimized: boolean, geoOptimized: boolean) {
  const completion = await zai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `You are an SEO content writer for TulsaCrete, a concrete contractor in Tulsa, Oklahoma.
        Create comprehensive, SEO-optimized blog content.
        ${seoOptimized ? 'Include target keywords naturally throughout. Optimize for search ranking.' : ''}
        ${geoOptimized ? 'Include local Tulsa/Oklahoma context and references.' : ''}
        Structure with H2 and H3 headings. Include practical tips and advice.`
      },
      {
        role: 'user',
        content: `Write a blog post about: ${topic}
        
        Requirements:
        - 1200-1500 words
        - Include meta title and description
        - Use H2 and H3 headings
        - Include internal linking suggestions
        - Add FAQ section with schema markup suggestions
        - Include Tulsa/Oklahoma context
        - End with call-to-action
        
        Target keywords: concrete contractor Tulsa, ${topic}, Tulsa concrete services`
      }
    ]
  });
  
  return {
    content: completion.choices[0]?.message?.content,
    seoMetadata: {
      focusKeyword: `concrete contractor Tulsa ${topic}`,
      secondaryKeywords: ['Tulsa concrete', 'concrete services Oklahoma', `${topic} Tulsa`],
      suggestedUrl: `/blog/${topic.toLowerCase().replace(/\s+/g, '-')}`,
      schemaType: 'Article',
      localSchema: geoOptimized ? {
        '@type': 'LocalBusiness',
        name: 'TulsaCrete',
        areaServed: ['Tulsa', 'Broken Arrow', 'Jenks', 'Bixby']
      } : null
    }
  };
}

async function generateEmailContent(zai: any, topic: string, seoOptimized: boolean, geoOptimized: boolean) {
  const completion = await zai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `You are an email marketing expert for TulsaCrete.
        Create compelling email content that drives action.
        Include personalization placeholders where appropriate.`
      },
      {
        role: 'user',
        content: `Create an email about: ${topic}
        
        Include:
        - 3 subject line options (under 50 chars each)
        - Preview text (under 90 chars)
        - Email body with personalization
        - Clear call-to-action
        - Contact info: (918) 520-3823, tulsacrete.com
        
        ${geoOptimized ? 'Reference Tulsa/Oklahoma area services.' : ''}`
      }
    ]
  });
  
  return {
    content: completion.choices[0]?.message?.content,
    bestSendTimes: ['Tuesday 10am', 'Thursday 2pm', 'Saturday 9am'],
    segmentation: ['Past Customers', 'Estimate Requests', 'Newsletter Subscribers']
  };
}

async function generateAdContent(zai: any, topic: string, seoOptimized: boolean, geoOptimized: boolean) {
  const completion = await zai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `You are a digital advertising copywriter for TulsaCrete.
        Create high-converting ad copy for Google Ads and social media ads.
        Focus on USPs: 50+ years experience, 4000 PSI concrete, free estimates.`
      },
      {
        role: 'user',
        content: `Create ad copy for: ${topic}
        
        Google Ads requirements:
        - 3 headline options (30 chars max each)
        - 2 description options (90 chars max each)
        
        Facebook Ads requirements:
        - Primary text (125 chars)
        - Headline (40 chars)
        - Description (30 chars)
        
        ${geoOptimized ? 'Target Tulsa, Oklahoma area. Include location-specific messaging.' : ''}
        Include urgency and call-to-action.`
      }
    ]
  });
  
  return {
    content: completion.choices[0]?.message?.content,
    targeting: geoOptimized ? {
      location: 'Tulsa, Oklahoma + 25 mile radius',
      demographics: 'Homeowners 35-65',
      interests: ['Home improvement', 'Construction', 'Real estate']
    } : null
  };
}

async function generateVideoScript(zai: any, topic: string, seoOptimized: boolean, geoOptimized: boolean) {
  const completion = await zai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `You are a video script writer for TulsaCrete.
        Create engaging video scripts optimized for YouTube and social media.
        Include visual cues and timing suggestions.`
      },
      {
        role: 'user',
        content: `Write a 60-second video script about: ${topic}
        
        Include:
        - Hook (first 3 seconds)
        - Main content with visual descriptions
        - Call-to-action
        - Suggested thumbnail description
        
        ${geoOptimized ? 'Mention Tulsa, Oklahoma. Show local context.' : ''}
        ${seoOptimized ? 'Include verbal keywords for SEO: "concrete contractor Tulsa", "Tulsa concrete services"' : ''}`
      }
    ]
  });
  
  return {
    script: completion.choices[0]?.message?.content,
    duration: '60 seconds',
    seoMetadata: {
      title: `${topic} | TulsaCrete - Tulsa's #1 Concrete Contractor`,
      tags: ['concrete', 'Tulsa', 'driveway', 'patio', 'construction', 'Oklahoma'],
      category: 'Education'
    }
  };
}

async function generateAudioScript(zai: any, topic: string, seoOptimized: boolean, geoOptimized: boolean) {
  const completion = await zai.chat.completions.create({
    messages: [
      {
        role: 'system',
        content: `You are an audio script writer for TulsaCrete.
        Create scripts optimized for podcasts, radio ads, and audio content.
        Keep under 200 words for standard audio.`
      },
      {
        role: 'user',
        content: `Write an audio script about: ${topic}
        
        Include:
        - Opening hook
        - Key message
        - Call-to-action with phone: (918) 520-3823
        
        ${geoOptimized ? 'Mention serving Tulsa, Broken Arrow, Jenks, Bixby, Owasso.' : ''}
        Make it conversational and natural sounding.`
      }
    ]
  });
  
  return {
    script: completion.choices[0]?.message?.content,
    estimatedDuration: '30-45 seconds',
    recommendedVoice: 'professional male or female',
    backgroundMusic: 'upbeat corporate'
  };
}

function generateHashtags(topic: string, platform: string): string[] {
  const base = ['#TulsaConcrete', '#ConcreteContractor', '#TulsaOK'];
  const topicTags = [`#${topic.replace(/\s+/g, '')}`];
  
  const platformSpecific: Record<string, string[]> = {
    instagram: ['#HomeImprovement', '#ConcreteWork', '#TulsaHome', '#DrivewayGoals'],
    tiktok: ['#HomeRenovation', '#ConstructionTok', '#DIYConcrete'],
    twitter: ['#Tulsa', '#Construction', '#HomeServices'],
    linkedin: ['#Construction', '#HomeServices', '#OklahomaBusiness'],
    facebook: ['#TulsaOklahoma', '#ConcreteServices'],
    youtube: ['#ConcreteTutorial', '#DIY', '#HomeImprovement'],
    pinterest: ['#HomeIdeas', '#OutdoorLiving', '#BackyardDesign']
  };
  
  return [...base, ...topicTags, ...(platformSpecific[platform] || [])];
}

function getBestPostingTimes(platform: string): string[] {
  const times: Record<string, string[]> = {
    facebook: ['Tuesday 10am', 'Thursday 2pm', 'Saturday 9am'],
    instagram: ['Monday 11am', 'Wednesday 7pm', 'Friday 5pm'],
    twitter: ['Monday 9am', 'Wednesday 12pm', 'Friday 3pm'],
    linkedin: ['Tuesday 8am', 'Wednesday 12pm', 'Thursday 5pm'],
    tiktok: ['Tuesday 7pm', 'Thursday 10pm', 'Saturday 11am'],
    youtube: ['Thursday 5pm', 'Friday 3pm', 'Saturday 9am'],
    pinterest: ['Saturday 9pm', 'Sunday 8pm', 'Monday 2pm']
  };
  
  return times[platform] || times.facebook;
}

function generateSocialSEO(topic: string, platform: string, geoOptimized: boolean) {
  return {
    altText: `TulsaCrete ${topic} - Professional Concrete Contractor Tulsa Oklahoma`,
    caption: `${topic} by TulsaCrete, Tulsa's premier concrete contractor. Call (918) 520-3823`,
    locationTag: geoOptimized ? 'Tulsa, Oklahoma' : null,
    mentions: ['@tulsacrete'],
    keywords: ['concrete contractor Tulsa', 'Tulsa concrete', topic]
  };
}
