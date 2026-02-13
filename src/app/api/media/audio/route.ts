import { NextResponse } from 'next/server';

export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const { 
      text, 
      voice = 'tongtong',
      speed = 1.0
    } = await request.json();
    
    if (!text) {
      return NextResponse.json({ success: false, error: 'Text is required' }, { status: 400 });
    }

    // Validate text length (max 1024 chars)
    if (text.length > 1024) {
      return NextResponse.json({ 
        success: false, 
        error: 'Text exceeds maximum length of 1024 characters. Current: ' + text.length 
      }, { status: 400 });
    }

    // Validate speed range
    if (speed < 0.5 || speed > 2.0) {
      return NextResponse.json({ 
        success: false, 
        error: 'Speed must be between 0.5 and 2.0. Current: ' + speed 
      }, { status: 400 });
    }

    console.log('Starting TTS for text length:', text.length);
    
    const ZAI = (await import('z-ai-web-dev-sdk')).default;
    const zai = await ZAI.create();
    
    // Create TTS audio - the SDK returns a standard Response object
    const response = await zai.audio.tts.create({
      input: text.trim(),
      voice: voice as any,
      speed: speed as any,
      response_format: 'wav',
      stream: false
    });

    // Get array buffer from Response object
    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(new Uint8Array(arrayBuffer));
    
    console.log('Audio buffer size:', buffer.length);
    
    // Convert to base64 for transmission
    const base64Audio = buffer.toString('base64');

    return NextResponse.json({
      success: true,
      audio: {
        base64: base64Audio,
        size: buffer.length,
        format: 'wav'
      }
    });
  } catch (error: any) {
    console.error('Audio generation error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error?.message || 'Failed to generate audio',
      details: error?.toString() || 'Unknown error'
    }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ audioFiles: [], message: 'Audio listing available' });
}
