import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { 
      text, 
      voice = 'tongtong',
      speed = 1.0,
      type = 'advertisement',
      platform = 'all'
    } = await request.json();
    
    if (!text) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    // Split text if it exceeds 1024 characters
    const textChunks = splitTextIntoChunks(text, 1000);
    const zai = await ZAI.create();
    
    const audioBuffers: Buffer[] = [];
    
    for (const chunk of textChunks) {
      const response = await zai.audio.tts.create({
        input: chunk,
        voice: voice as any,
        speed: speed as any,
        response_format: 'wav',
        stream: false
      });
      
      const arrayBuffer = await response.arrayBuffer();
      audioBuffers.push(Buffer.from(new Uint8Array(arrayBuffer)));
    }
    
    // Combine audio buffers if multiple chunks
    const finalBuffer = audioBuffers.length === 1 
      ? audioBuffers[0] 
      : Buffer.concat(audioBuffers);
    
    // Save audio file
    const filename = `tulsacrete_audio_${Date.now()}.wav`;
    const outputPath = path.join(process.cwd(), 'download', 'audio', filename);
    
    if (!fs.existsSync(path.dirname(outputPath))) {
      fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    }
    
    fs.writeFileSync(outputPath, finalBuffer);
    
    // Generate SEO-optimized metadata
    const metadata = generateAudioMetadata(text, type, platform);

    return NextResponse.json({
      success: true,
      audio: {
        filename,
        path: `/download/audio/${filename}`,
        size: finalBuffer.length,
        duration: estimateDuration(text, speed),
        format: 'wav'
      },
      seo: metadata
    });
  } catch (error) {
    console.error('Audio generation error:', error);
    return NextResponse.json({ error: 'Failed to generate audio' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const audioDir = path.join(process.cwd(), 'download', 'audio');
    
    if (!fs.existsSync(audioDir)) {
      return NextResponse.json({ audioFiles: [] });
    }
    
    const files = fs.readdirSync(audioDir)
      .filter(f => f.endsWith('.wav') || f.endsWith('.mp3'))
      .map(filename => {
        const filePath = path.join(audioDir, filename);
        const stats = fs.statSync(filePath);
        return {
          filename,
          path: `/download/audio/${filename}`,
          size: stats.size,
          createdAt: stats.birthtime
        };
      })
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 20);
    
    return NextResponse.json({ audioFiles: files });
  } catch (error) {
    console.error('Error listing audio:', error);
    return NextResponse.json({ audioFiles: [] });
  }
}

function splitTextIntoChunks(text: string, maxLength: number): string[] {
  if (text.length <= maxLength) {
    return [text];
  }
  
  const chunks: string[] = [];
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  
  let currentChunk = '';
  for (const sentence of sentences) {
    if ((currentChunk + sentence).length <= maxLength) {
      currentChunk += sentence;
    } else {
      if (currentChunk) chunks.push(currentChunk.trim());
      currentChunk = sentence;
    }
  }
  if (currentChunk) chunks.push(currentChunk.trim());
  
  return chunks;
}

function estimateDuration(text: string, speed: number): number {
  // Average speaking rate is ~150 words per minute
  const words = text.split(/\s+/).length;
  const baseMinutes = words / 150;
  const adjustedMinutes = baseMinutes / speed;
  return Math.round(adjustedMinutes * 60); // Return seconds
}

function generateAudioMetadata(text: string, type: string, platform: string) {
  return {
    title: `TulsaCrete ${type} - Professional Concrete Services Tulsa`,
    description: `Audio content from TulsaCrete, Tulsa's premier concrete contractor. 50+ years experience, 4000 PSI concrete, free estimates.`,
    transcript: text,
    keywords: [
      'concrete contractor Tulsa',
      'Tulsa concrete',
      'concrete services',
      'TulsaCrete',
      'driveway installation Tulsa'
    ],
    schema: {
      '@type': 'AudioObject',
      name: `TulsaCrete ${type}`,
      description: text.substring(0, 200),
      transcript: text,
      author: {
        '@type': 'Organization',
        name: 'TulsaCrete'
      },
      contentLocation: {
        '@type': 'Place',
        name: 'Tulsa, Oklahoma'
      }
    },
    geoTags: {
      location: 'Tulsa, Oklahoma',
      region: 'OK',
      serviceAreas: ['Tulsa', 'Broken Arrow', 'Jenks', 'Bixby', 'Owasso']
    },
    socialPlatforms: {
      spotify: {
        title: 'TulsaCrete Concrete Services',
        description: 'Professional concrete work in Tulsa, OK'
      },
      applePodcasts: {
        title: 'TulsaCrete Concrete Tips',
        category: 'Education'
      },
      youtube: {
        title: `${text.substring(0, 50)}... | TulsaCrete`,
        tags: ['concrete', 'Tulsa', 'home improvement']
      }
    }
  };
}

// Generate audio content suggestions
export async function PUT(request: Request) {
  try {
    const { purpose, service } = await request.json();
    const zai = await ZAI.create();
    
    const completion = await zai.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: `You are a professional script writer for TulsaCrete, a concrete contractor in Tulsa, Oklahoma. 
          Write scripts that are professional, engaging, and optimized for audio. 
          Include calls-to-action with phone number (918) 520-3823.
          Mention key USPs: 50+ years experience, 4000 PSI concrete, free estimates.`
        },
        {
          role: 'user',
          content: `Write a ${purpose} script for ${service} service. 
          Keep it under 200 words for audio. Make it engaging and include local SEO keywords for Tulsa, Oklahoma.`
        }
      ]
    });
    
    return NextResponse.json({
      success: true,
      script: completion.choices[0]?.message?.content
    });
  } catch (error) {
    console.error('Script generation error:', error);
    return NextResponse.json({ error: 'Failed to generate script' }, { status: 500 });
  }
}
