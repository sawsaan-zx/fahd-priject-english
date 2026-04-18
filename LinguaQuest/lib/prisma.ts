import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// دالة مساعدة لإغلاق الاتصال عند الحاجة
export async function disconnectPrisma() {
  await prisma.$disconnect();
}

// دالة مساعدة لتهيئة Prisma مع إعدادات إضافية
export function getPrismaClient() {
  return prisma;
}
