import { NextResponse } from 'next/server';

export const maxDuration = 60; // Set max duration to 60 seconds

export async function POST(request: Request) {
  try {
    const { prompt, size = '1024x1024', type = 'social', platform = 'all' } = await request.json();
    
    if (!prompt) {
      return NextResponse.json({ success: false, error: 'Prompt is required' }, { status: 400 });
    }

    console.log('Starting image generation for:', prompt.substring(0, 50));
    
    // Dynamic import to avoid issues
    const ZAI = (await import('z-ai-web-dev-sdk')).default;
    const zai = await ZAI.create();
    
    // Enhance prompt with TulsaCrete branding
    const enhancedPrompt = `${prompt}, professional construction photography, high quality, detailed, Tulsa Oklahoma concrete work`;
    console.log('Enhanced prompt:', enhancedPrompt.substring(0, 100));
    
    // Generate image
    const response = await zai.images.generations.create({
      prompt: enhancedPrompt,
      size: size as '1024x1024' | '768x1344' | '864x1152' | '1344x768' | '1152x864' | '1440x720' | '720x1440'
    });

    if (!response.data || !response.data[0] || !response.data[0].base64) {
      console.error('Invalid response from image API');
      return NextResponse.json({ success: false, error: 'Invalid response from image generation' }, { status: 500 });
    }

    const imageBase64 = response.data[0].base64;
    console.log('Image generated successfully, base64 length:', imageBase64.length);

    return NextResponse.json({
      success: true,
      image: {
        base64: imageBase64,
        size: imageBase64.length,
        width: parseInt(size.split('x')[0]),
        height: parseInt(size.split('x')[1])
      },
      enhancedPrompt,
      seo: {
        altText: `TulsaCrete ${prompt} - Professional Concrete Contractor Tulsa Oklahoma`,
        title: `${prompt} | TulsaCrete Concrete Services`,
        description: `Professional ${prompt} by TulsaCrete, Tulsa's premier concrete contractor. 50+ years experience, 4000 PSI concrete, free estimates.`,
        keywords: ['concrete contractor Tulsa', 'Tulsa concrete', 'concrete driveway', 'TulsaCrete']
      }
    });
  } catch (error: any) {
    console.error('Image generation error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error?.message || 'Failed to generate image',
      details: error?.toString() || 'Unknown error'
    }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ images: [], message: 'Image listing available' });
}
