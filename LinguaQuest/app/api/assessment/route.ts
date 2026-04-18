import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { generateAssessmentQuestions } from '@/lib/openai';

/**
 * GET /api/assessment
 * الحصول على أسئلة اختبار المستوى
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
    const level = searchParams.get('level') || 'A1';
    const count = parseInt(searchParams.get('count') || '10');

    // توليد الأسئلة باستخدام OpenAI
    const questions = await generateAssessmentQuestions(level, count);

    return NextResponse.json({
      success: true,
      questions,
      level,
      totalQuestions: questions.length,
    });
  } catch (error: any) {
    console.error('Error generating assessment:', error);
    return NextResponse.json(
      { error: error.message || 'فشل توليد الأسئلة' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/assessment
 * حفظ نتيجة اختبار المستوى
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
    const { answers, score, level, strengths, weaknesses } = body;

    // حفظ نتيجة التقييم
    const assessment = await prisma.assessment.create({
      data: {
        userId: (session.user as any).id,
        level,
        score,
        strengths,
        weaknesses,
        details: { answers },
      },
    });

    // تحديث مستوى المستخدم
    await prisma.user.update({
      where: { id: (session.user as any).id },
      data: { level },
    });

    // منح نقاط إنجاز
    await prisma.user.update({
      where: { id: (session.user as any).id },
      data: {
        points: { increment: 100 },
      },
    });

    return NextResponse.json({
      success: true,
      assessment,
      message: 'تم حفظ نتيجة الاختبار بنجاح',
    });
  } catch (error: any) {
    console.error('Error saving assessment:', error);
    return NextResponse.json(
      { error: error.message || 'فشل حفظ النتيجة' },
      { status: 500 }
    );
  }
}
