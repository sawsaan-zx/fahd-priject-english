import type { Metadata } from 'next';
import { Inter, Tajawal } from 'next/font/google';
import './globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
});

const tajawal = Tajawal({ 
  weight: ['300', '400', '500', '700', '900'],
  subsets: ['arabic'],
  variable: '--font-tajawal',
});

export const metadata: Metadata = {
  title: 'LinguaQuest - تعلم الإنجليزية بذكاء',
  description: 'منصة متكاملة لتعلم اللغة الإنجليزية باستخدام الذكاء الاصطناعي والطرق المبتكرة',
  keywords: ['تعلم الإنجليزية', 'لغة', 'تعليم', 'AI', 'قصص تفاعلية'],
  authors: [{ name: 'LinguaQuest Team' }],
  openGraph: {
    title: 'LinguaQuest - تعلم الإنجليزية بذكاء',
    description: 'اكتشف طريقة جديدة ومبتكرة لتعلم الإنجليزية',
    type: 'website',
    locale: 'ar_AR',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${inter.variable} ${tajawal.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
