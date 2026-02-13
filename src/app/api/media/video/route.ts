import { NextResponse } from 'next/server';

export const maxDuration = 60;

export async function POST(request: Request) {
  try {
    const { 
      prompt, 
      imageUrl, 
      duration = 5, 
      quality = 'speed',
      fps = 30,
      withAudio = false
    } = await request.json();
    
    if (!prompt && !imageUrl) {
      return NextResponse.json({ success: false, error: 'Prompt or imageUrl is required' }, { status: 400 });
    }

    console.log('Starting video generation for:', prompt?.substring(0, 50));
    
    const ZAI = (await import('z-ai-web-dev-sdk')).default;
    const zai = await ZAI.create();
    
    // Enhance prompt
    const enhancedPrompt = `${prompt}, professional quality, smooth motion, high definition`;
    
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
    
    console.log('Video task created:', task.id, 'Status:', task.task_status);

    return NextResponse.json({
      success: true,
      taskId: task.id,
      status: task.task_status,
      enhancedPrompt
    });
  } catch (error: any) {
    console.error('Video generation error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error?.message || 'Failed to generate video',
      details: error?.toString() || 'Unknown error'
    }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const taskId = searchParams.get('taskId');
    
    if (!taskId) {
      return NextResponse.json({ videos: [], message: 'No taskId provided' });
    }
    
    console.log('Checking video task status:', taskId);
    
    const ZAI = (await import('z-ai-web-dev-sdk')).default;
    const zai = await ZAI.create();
    const result = await zai.async.result.query(taskId);
    
    console.log('Video task status:', result.task_status);
    
    return NextResponse.json({
      success: true,
      status: result.task_status,
      taskId,
      videoUrl: result.task_status === 'SUCCESS' 
        ? (result.video_result?.[0]?.url || result.video_url || result.url || result.video)
        : null
    });
  } catch (error: any) {
    console.error('Video status error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error?.message || 'Failed to check video status',
      details: error?.toString() || 'Unknown error'
    }, { status: 500 });
  }
}
