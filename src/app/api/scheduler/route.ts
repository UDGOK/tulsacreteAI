import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// Platform-specific best posting times and frequencies
const PLATFORM_CONFIG = {
  facebook: {
    name: 'Facebook',
    postsPerDay: 1,
    bestTimes: ['09:00', '13:00', '16:00'],
    bestDays: ['Wednesday', 'Thursday', 'Friday'],
    contentType: ['image', 'video', 'link'],
    maxHashtags: 3,
    optimalLength: { min: 40, max: 80 },
    algorithm: 'Meaningful interactions, comments prioritized'
  },
  instagram: {
    name: 'Instagram',
    postsPerDay: 2,
    bestTimes: ['11:00', '14:00', '19:00'],
    bestDays: ['Monday', 'Tuesday', 'Wednesday'],
    contentType: ['image', 'carousel', 'reel', 'story'],
    maxHashtags: 30,
    optimalLength: { min: 125, max: 150 },
    algorithm: 'Engagement rate, saves, shares, time spent'
  },
  twitter: {
    name: 'X (Twitter)',
    postsPerDay: 3,
    bestTimes: ['08:00', '12:00', '17:00'],
    bestDays: ['Monday', 'Tuesday', 'Wednesday'],
    contentType: ['text', 'image', 'video', 'thread'],
    maxHashtags: 2,
    optimalLength: { min: 71, max: 100 },
    algorithm: 'Recency, engagement, media attachments'
  },
  linkedin: {
    name: 'LinkedIn',
    postsPerDay: 1,
    bestTimes: ['07:00', '08:00', '17:00'],
    bestDays: ['Tuesday', 'Wednesday', 'Thursday'],
    contentType: ['article', 'image', 'document'],
    maxHashtags: 5,
    optimalLength: { min: 1500, max: 2000 },
    algorithm: 'Professional engagement, dwell time'
  },
  tiktok: {
    name: 'TikTok',
    postsPerDay: 3,
    bestTimes: ['07:00', '10:00', '19:00'],
    bestDays: ['Tuesday', 'Thursday', 'Friday'],
    contentType: ['video'],
    maxHashtags: 5,
    optimalLength: { min: 21, max: 34 },
    algorithm: 'Watch time, engagement, completion rate'
  },
  youtube: {
    name: 'YouTube',
    postsPerDay: 0.14, // 1 per week
    bestTimes: ['12:00', '15:00', '18:00'],
    bestDays: ['Thursday', 'Friday', 'Saturday'],
    contentType: ['video', 'shorts'],
    maxHashtags: 15,
    optimalLength: { min: 8, max: 15 }, // minutes
    algorithm: 'Watch time, CTR, session time'
  },
  pinterest: {
    name: 'Pinterest',
    postsPerDay: 5,
    bestTimes: ['08:00', '14:00', '21:00'],
    bestDays: ['Saturday', 'Sunday', 'Monday'],
    contentType: ['image', 'video'],
    maxHashtags: 20,
    optimalLength: { min: 100, max: 500 },
    algorithm: 'Pin engagement, saves, clicks'
  },
  google_business: {
    name: 'Google Business Profile',
    postsPerDay: 1,
    bestTimes: ['09:00', '10:00'],
    bestDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    contentType: ['update', 'offer', 'event'],
    maxHashtags: 0,
    optimalLength: { min: 150, max: 300 },
    algorithm: 'Local relevance, engagement'
  }
};

// Automated Content Scheduler
export async function POST(request: Request) {
  try {
    const { action, platform, content, scheduledTime } = await request.json();
    
    if (action === 'generate-schedule') {
      return NextResponse.json(generateWeeklySchedule());
    }
    
    if (action === 'get-best-time') {
      return NextResponse.json({
        platform,
        config: PLATFORM_CONFIG[platform as keyof typeof PLATFORM_CONFIG],
        nextBestTime: getNextBestTime(platform)
      });
    }
    
    if (action === 'schedule-post') {
      // Store scheduled post (in production, use database)
      const scheduledPost = {
        id: `post_${Date.now()}`,
        platform,
        content,
        scheduledTime,
        status: 'scheduled',
        createdAt: new Date().toISOString()
      };
      
      return NextResponse.json({
        success: true,
        scheduledPost,
        message: `Post scheduled for ${scheduledTime} on ${platform}`
      });
    }
    
    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Scheduler error:', error);
    return NextResponse.json({ error: 'Scheduler error' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    platforms: PLATFORM_CONFIG,
    currentRecommendations: getCurrentRecommendations(),
    weeklySchedule: generateWeeklySchedule()
  });
}

function generateWeeklySchedule() {
  const schedule: any[] = [];
  const today = new Date();
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
    
    Object.entries(PLATFORM_CONFIG).forEach(([platformId, config]) => {
      const postsNeeded = config.postsPerDay >= 1 ? Math.floor(config.postsPerDay) : 
                         (i % Math.floor(1 / config.postsPerDay) === 0 ? 1 : 0);
      
      for (let p = 0; p < postsNeeded; p++) {
        const bestTime = config.bestTimes[p % config.bestTimes.length];
        schedule.push({
          platform: platformId,
          platformName: config.name,
          date: date.toISOString().split('T')[0],
          day: dayName,
          time: bestTime,
          contentType: config.contentType[0],
          status: 'pending',
          priority: config.bestDays.includes(dayName) ? 'high' : 'medium'
        });
      }
    });
  }
  
  return schedule.sort((a, b) => 
    new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime()
  );
}

function getNextBestTime(platform: string) {
  const config = PLATFORM_CONFIG[platform as keyof typeof PLATFORM_CONFIG];
  if (!config) return null;
  
  const now = new Date();
  const today = now.toLocaleDateString('en-US', { weekday: 'long' });
  const currentHour = now.getHours();
  
  // Find next best time today
  for (const time of config.bestTimes) {
    const hour = parseInt(time.split(':')[0]);
    if (hour > currentHour) {
      return {
        date: now.toISOString().split('T')[0],
        time,
        isToday: true
      };
    }
  }
  
  // If no time left today, find first best time tomorrow
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  
  return {
    date: tomorrow.toISOString().split('T')[0],
    time: config.bestTimes[0],
    isToday: false
  };
}

function getCurrentRecommendations() {
  const now = new Date();
  const currentHour = now.getHours();
  const currentDay = now.toLocaleDateString('en-US', { weekday: 'long' });
  
  const recommendations: any[] = [];
  
  Object.entries(PLATFORM_CONFIG).forEach(([platformId, config]) => {
    const isBestDay = config.bestDays.includes(currentDay);
    const upcomingBestTime = config.bestTimes.find(t => parseInt(t.split(':')[0]) > currentHour);
    
    if (isBestDay && upcomingBestTime) {
      recommendations.push({
        platform: platformId,
        name: config.name,
        action: 'Post now or schedule for',
        time: upcomingBestTime,
        reason: `${currentDay} is a best day for ${config.name}`
      });
    }
  });
  
  return recommendations;
}
