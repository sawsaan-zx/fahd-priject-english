import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { generateInteractiveStory } from '@/lib/openai';

/**
 * GET /api/stories
 * الحصول على قائمة القصص أو قصة محددة
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'يجب تسجيل الدخول أولاً' },
        { status: 401 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const storyId = searchParams.get('id');
    const level = searchParams.get('level') || 'A1';
    const category = searchParams.get('category');

    if (storyId) {
      // الحصول على قصة محددة
      const story = await prisma.story.findUnique({
        where: { id: storyId },
        include: {
          progresses: {
            where: { userId: (session.user as any).id },
          },
        },
      });

      if (!story) {
        return NextResponse.json(
          { error: 'القصة غير موجودة' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        success: true,
        story,
      });
    }

    // الحصول على قائمة القصص
    const stories = await prisma.story.findMany({
      where: {
        ...(level && { level }),
        ...(category && { category }),
      },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });

    return NextResponse.json({
      success: true,
      stories,
      total: stories.length,
    });
  } catch (error: any) {
    console.error('Error fetching stories:', error);
    return NextResponse.json(
      { error: error.message || 'فشل جلب القصص' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/stories
 * إنشاء قصة جديدة باستخدام AI
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'يجب تسجيل الدخول أولاً' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { level, theme, title, description, category } = body;

    // توليد القصة باستخدام OpenAI
    const storyData = await generateInteractiveStory(level || 'A1', theme);

    // حفظ القصة في قاعدة البيانات
    const story = await prisma.story.create({
      data: {
        title: title || storyData.title,
        description: description || storyData.description,
        level: level || 'A1',
        category: category || 'general',
        content: storyData,
      },
    });

    return NextResponse.json({
      success: true,
      story,
      message: 'تم إنشاء القصة بنجاح',
    });
  } catch (error: any) {
    console.error('Error creating story:', error);
    return NextResponse.json(
      { error: error.message || 'فشل إنشاء القصة' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/stories/progress
 * تحديث تقدم المستخدم في قصة
 */
export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession();
    
    if (!session?.user) {
      return NextResponse.json(
        { error: 'يجب تسجيل الدخول أولاً' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { storyId, currentChapter, choices, completed, score } = body;

    // تحديث أو إنشاء تقدم المستخدم
    const progress = await prisma.storyProgress.upsert({
      where: {
        userId_storyId: {
          userId: (session.user as any).id,
          storyId,
        },
      },
      update: {
        currentChapter,
        choices,
        completed,
        score,
      },
      create: {
        userId: (session.user as any).id,
        storyId,
        currentChapter,
        choices,
        completed,
        score,
      },
    });

    // منح نقاط إذا أكمل القصة
    if (completed) {
      await prisma.user.update({
        where: { id: (session.user as any).id },
        data: {
          points: { increment: score || 50 },
        },
      });
    }

    return NextResponse.json({
      success: true,
      progress,
      message: 'تم حفظ التقدم بنجاح',
    });
  } catch (error: any) {
    console.error('Error updating story progress:', error);
    return NextResponse.json(
      { error: error.message || 'فشل حفظ التقدم' },
      { status: 500 }
    );
  }
}
