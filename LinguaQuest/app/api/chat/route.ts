import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { prisma } from '@/lib/prisma';
import { createChatResponse } from '@/lib/openai';

/**
 * POST /api/chat
 * إرسال رسالة والحصول على رد من الشخصية الذكية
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
    const { message, conversationHistory = [], character, level } = body;

    if (!message) {
      return NextResponse.json(
        { error: 'الرسالة مطلوبة' },
        { status: 400 }
      );
    }

    // تحضير سجل المحادثة
    const messages = [
      ...conversationHistory.slice(-10), // آخر 10 رسائل فقط
      { role: 'user', content: message },
    ];

    // الحصول على الرد من AI
    const response = await createChatResponse(
      messages,
      character,
      level || 'intermediate'
    );

    // حفظ المحادثة في قاعدة البيانات (اختياري)
    // يمكن تطوير هذا الجزء لحفظ سجل كامل للمحادثات

    return NextResponse.json({
      success: true,
      message: response.message,
      model: response.model,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('Error in chat:', error);
    return NextResponse.json(
      { error: error.message || 'فشل إرسال الرسالة' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/chat/characters
 * الحصول على قائمة الشخصيات المتاحة
 */
export async function GET() {
  const characters = [
    {
      id: 'emma',
      name: 'Emma',
      description: 'معلمة إنجليزية ودية ومتحمسة',
      avatar: '/avatars/emma.png',
      specialty: 'grammar',
    },
    {
      id: 'john',
      name: 'John',
      description: 'رجل أعمال أمريكي، مثالي للمحادثات العملية',
      avatar: '/avatars/john.png',
      specialty: 'business',
    },
    {
      id: 'sarah',
      name: 'Sarah',
      description: 'طالبة جامعية، رائعة للمحادثات اليومية',
      avatar: '/avatars/sarah.png',
      specialty: 'casual',
    },
    {
      id: 'professor',
      name: 'Professor Williams',
      description: 'أستاذ جامعي متخصص في الأدب الإنجليزي',
      avatar: '/avatars/professor.png',
      specialty: 'literature',
    },
  ];

  return NextResponse.json({
    success: true,
    characters,
  });
}
