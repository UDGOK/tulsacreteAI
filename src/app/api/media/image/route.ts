import { NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const { prompt, size = '1024x1024', type = 'social', platform = 'all' } = await request.json();
    
    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const zai = await ZAI.create();
    
    // Enhance prompt with TulsaCrete branding and SEO keywords
    const enhancedPrompt = enhancePromptForSEO(prompt, type, platform);
    
    // Generate image
    const response = await zai.images.generations.create({
      prompt: enhancedPrompt,
      size: size as any
    });

    const imageBase64 = response.data[0].base64;
    
    // Save image to download directory
    const filename = `tulsacrete_${type}_${Date.now()}.png`;
    const outputPath = path.join(process.cwd(), 'download', 'images', filename);
    
    // Ensure directory exists
    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    const buffer = Buffer.from(imageBase64, 'base64');
    fs.writeFileSync(outputPath, buffer);

    // Generate SEO-optimized metadata
    const metadata = generateImageMetadata(prompt, type, platform);

    return NextResponse.json({
      success: true,
      image: {
        filename,
        path: `/download/images/${filename}`,
        base64: imageBase64,
        size: buffer.length,
        width: parseInt(size.split('x')[0]),
        height: parseInt(size.split('x')[1])
      },
      seo: metadata,
      enhancedPrompt
    });
  } catch (error) {
    console.error('Image generation error:', error);
    return NextResponse.json({ error: 'Failed to generate image' }, { status: 500 });
  }
}

function enhancePromptForSEO(prompt: string, type: string, platform: string): string {
  const brandModifiers = [
    'professional construction photography',
    'high quality',
    'detailed',
    'Tulsa Oklahoma concrete work'
  ];
  
  const typeModifiers: Record<string, string[]> = {
    social: ['vibrant colors', 'eye-catching', 'social media optimized'],
    blog: ['informative', 'professional', 'editorial style'],
    ad: ['compelling', 'attention-grabbing', 'marketing quality'],
    hero: ['dramatic lighting', 'wide angle', 'impressive scale'],
    project: ['before and after', 'transformation', 'professional documentation']
  };
  
  const platformModifiers: Record<string, string[]> = {
    facebook: ['engaging visual', 'facebook optimized'],
    instagram: ['instagram optimized', 'vibrant'],
    linkedin: ['professional', 'corporate style'],
    twitter: ['twitter card optimized'],
    pinterest: ['pinterest optimized', 'tall format'],
    youtube: ['youtube thumbnail style', 'bold'],
    all: ['versatile', 'multi-platform ready']
  };
  
  const modifiers = [
    prompt,
    ...brandModifiers,
    ...(typeModifiers[type] || []),
    ...(platformModifiers[platform] || [])
  ];
  
  return modifiers.join(', ');
}

function generateImageMetadata(prompt: string, type: string, platform: string) {
  const keywords = extractKeywords(prompt);
  
  return {
    altText: `TulsaCrete ${prompt} - Professional Concrete Contractor Tulsa Oklahoma`,
    title: `${prompt} | TulsaCrete Concrete Services`,
    description: `Professional ${prompt} by TulsaCrete, Tulsa's premier concrete contractor. 50+ years experience, 4000 PSI concrete, free estimates. Call (918) 520-3823.`,
    keywords: keywords,
    schema: {
      '@type': 'ImageObject',
      name: `${prompt} - TulsaCrete`,
      description: `Professional concrete work in Tulsa, OK`,
      author: 'TulsaCrete',
      locationCreated: {
        '@type': 'Place',
        name: 'Tulsa, Oklahoma'
      }
    },
    geoTags: {
      location: 'Tulsa, Oklahoma',
      region: 'OK',
      coordinates: { lat: 36.1540, lng: -95.9928 },
      serviceAreas: ['Tulsa', 'Broken Arrow', 'Jenks', 'Bixby', 'Owasso']
    }
  };
}

function extractKeywords(prompt: string): string[] {
  const baseKeywords = [
    'concrete contractor Tulsa',
    'Tulsa concrete',
    'concrete driveway',
    'concrete patio',
    'TulsaCrete'
  ];
  
  const promptWords = prompt.toLowerCase().split(/\s+/);
  const relevantWords = promptWords.filter(word => 
    word.length > 3 && 
    !['with', 'from', 'this', 'that', 'have', 'been'].includes(word)
  );
  
  return [...new Set([...baseKeywords, ...relevantWords])];
}

export async function GET() {
  try {
    const imagesDir = path.join(process.cwd(), 'download', 'images');
    
    if (!fs.existsSync(imagesDir)) {
      return NextResponse.json({ images: [] });
    }
    
    const files = fs.readdirSync(imagesDir)
      .filter(f => f.endsWith('.png') || f.endsWith('.jpg'))
      .map(filename => {
        const filePath = path.join(imagesDir, filename);
        const stats = fs.statSync(filePath);
        return {
          filename,
          path: `/download/images/${filename}`,
          size: stats.size,
          createdAt: stats.birthtime
        };
      })
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, 20);
    
    return NextResponse.json({ images: files });
  } catch (error) {
    console.error('Error listing images:', error);
    return NextResponse.json({ images: [] });
  }
}
