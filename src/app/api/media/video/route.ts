import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { 
      prompt, 
      imageUrl, 
      duration = 5, 
      quality = 'speed',
      fps = 30,
      withAudio = false,
      type = 'social',
      platform = 'all'
    } = await request.json();
    
    if (!prompt && !imageUrl) {
      return NextResponse.json({ error: 'Prompt or imageUrl is required' }, { status: 400 });
    }

    const zai = await ZAI.create();
    
    // Enhance prompt with TulsaCrete branding and GEO/SEO keywords
    const enhancedPrompt = enhancePromptForVideo(prompt || '', type, platform);
    
    // Create video generation task
    const taskParams: any = {
      prompt: enhancedPrompt,
      quality: quality as 'speed' | 'quality',
      duration: duration as 5 | 10,
      fps: fps as 30 | 60,
      with_audio: withAudio
    };
    
    if (imageUrl) {
      taskParams.image_url = imageUrl;
    }
    
    const task = await zai.video.generations.create(taskParams);
    
    return NextResponse.json({
      success: true,
      taskId: task.id,
      status: task.task_status,
      enhancedPrompt,
      seo: generateVideoMetadata(prompt || '', type, platform)
    });
  } catch (error) {
    console.error('Video generation error:', error);
    return NextResponse.json({ error: 'Failed to generate video' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const taskId = searchParams.get('taskId');
    
    if (!taskId) {
      // List recent videos
      const videosDir = path.join(process.cwd(), 'download', 'videos');
      
      if (!fs.existsSync(videosDir)) {
        return NextResponse.json({ videos: [] });
      }
      
      const files = fs.readdirSync(videosDir)
        .filter(f => f.endsWith('.mp4') || f.endsWith('.webm'))
        .map(filename => {
          const filePath = path.join(videosDir, filename);
          const stats = fs.statSync(filePath);
          return {
            filename,
            path: `/download/videos/${filename}`,
            size: stats.size,
            createdAt: stats.birthtime
          };
        })
        .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        .slice(0, 20);
      
      return NextResponse.json({ videos: files });
    }
    
    // Poll for task status
    const zai = await ZAI.create();
    const result = await zai.async.result.query(taskId);
    
    if (result.task_status === 'SUCCESS') {
      const videoUrl = result.video_result?.[0]?.url ||
                      result.video_url ||
                      result.url;
      
      // Download and save video
      if (videoUrl) {
        try {
          const videoResponse = await fetch(videoUrl);
          const arrayBuffer = await videoResponse.arrayBuffer();
          const buffer = Buffer.from(arrayBuffer);
          
          const filename = `tulsacrete_video_${taskId}.mp4`;
          const outputPath = path.join(process.cwd(), 'download', 'videos', filename);
          
          if (!fs.existsSync(path.dirname(outputPath))) {
            fs.mkdirSync(path.dirname(outputPath), { recursive: true });
          }
          
          fs.writeFileSync(outputPath, buffer);
          
          return NextResponse.json({
            success: true,
            status: 'SUCCESS',
            video: {
              filename,
              path: `/download/videos/${filename}`,
              size: buffer.length,
              externalUrl: videoUrl
            }
          });
        } catch (downloadError) {
          console.error('Error saving video:', downloadError);
          return NextResponse.json({
            success: true,
            status: 'SUCCESS',
            videoUrl
          });
        }
      }
    }
    
    return NextResponse.json({
      success: true,
      status: result.task_status,
      taskId
    });
  } catch (error) {
    console.error('Video status error:', error);
    return NextResponse.json({ error: 'Failed to check video status' }, { status: 500 });
  }
}

function enhancePromptForVideo(prompt: string, type: string, platform: string): string {
  const brandModifiers = [
    'professional quality',
    'smooth motion',
    'high definition'
  ];
  
  const typeModifiers: Record<string, string[]> = {
    social: ['engaging motion', 'attention grabbing', 'social media ready'],
    ad: ['compelling', 'marketing focused', 'call-to-action friendly'],
    project: ['construction time-lapse', 'professional documentation', 'transformation showcase'],
    testimonial: ['professional interview style', 'customer testimonial', 'trust building'],
    tutorial: ['educational', 'step-by-step', 'informative']
  };
  
  const platformModifiers: Record<string, string[]> = {
    tiktok: ['vertical format', 'fast-paced', 'trending style'],
    instagram: ['instagram reels style', 'engaging', 'story-friendly'],
    youtube: ['youtube optimized', 'widescreen', 'professional'],
    facebook: ['facebook video', 'engaging', 'shareable'],
    all: ['versatile format', 'multi-platform']
  };
  
  const modifiers = [
    prompt,
    ...brandModifiers,
    ...(typeModifiers[type] || []),
    ...(platformModifiers[platform] || [])
  ];
  
  return modifiers.join(', ');
}

function generateVideoMetadata(prompt: string, type: string, platform: string) {
  return {
    title: `${prompt} | TulsaCrete Concrete Services Tulsa OK`,
    description: `Watch our professional ${prompt} project by TulsaCrete. Tulsa's premier concrete contractor with 50+ years experience. 4000 PSI concrete, free estimates. Call (918) 520-3823.`,
    tags: [
      'concrete contractor Tulsa',
      'Tulsa concrete',
      'concrete driveway',
      'concrete patio',
      'TulsaCrete',
      'Tulsa Oklahoma',
      'concrete work',
      'driveway installation',
      platform
    ],
    schema: {
      '@type': 'VideoObject',
      name: `${prompt} - TulsaCrete`,
      description: `Professional concrete work in Tulsa, OK`,
      thumbnailUrl: 'https://tulsacrete.com/images/',
      uploadDate: new Date().toISOString(),
      author: {
        '@type': 'Organization',
        name: 'TulsaCrete'
      },
      publisher: {
        '@type': 'Organization',
        name: 'TulsaCrete',
        logo: {
          '@type': 'ImageObject',
          url: 'https://tulsacrete.com/images/logo.png'
        }
      },
      contentLocation: {
        '@type': 'Place',
        name: 'Tulsa, Oklahoma'
      }
    },
    geoTags: {
      location: 'Tulsa, Oklahoma',
      region: 'OK',
      coordinates: { lat: 36.1540, lng: -95.9928 },
      serviceAreas: ['Tulsa', 'Broken Arrow', 'Jenks', 'Bixby', 'Owasso', 'Sand Springs']
    },
    socialOptimization: {
      youtube: {
        title: `${prompt} | TulsaCrete - Tulsa's #1 Concrete Contractor`,
        tags: ['concrete', 'Tulsa', 'driveway', 'patio', 'construction', 'Oklahoma']
      },
      tiktok: {
        hashtags: ['#TulsaConcrete', '#ConcreteWork', '#DrivewayGoals', '#HomeImprovement', '#TulsaOK']
      },
      instagram: {
        hashtags: ['#TulsaConcrete', '#ConcreteContractor', '#DrivewayInstallation', '#TulsaOK', '#HomeRenovation']
      }
    }
  };
}
