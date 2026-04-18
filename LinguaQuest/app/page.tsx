import Link from 'next/link';
import { ArrowLeft, BookOpen, Trophy, MessageCircle, Brain } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-800">
      {/* الترويسة */}
      <nav className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-white">LinguaQuest</h1>
          <div className="flex items-center space-x-4 space-x-reverse">
            <Link
              href="/api/auth/signin"
              className="text-white hover:text-gray-200 transition-colors"
            >
              تسجيل الدخول
            </Link>
            <Link
              href="/api/auth/signup"
              className="bg-white text-primary-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg"
            >
              ابدأ مجاناً
            </Link>
          </div>
        </div>
      </nav>

      {/* القسم الرئيسي */}
      <main className="container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            تعلم الإنجليزية بذكاء{' '}
            <span className="block mt-2 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              وبطريقة مبتكرة
            </span>
          </h2>
          <p className="text-xl text-gray-200 mb-10 max-w-2xl mx-auto">
            منصة تعليمية متكاملة تستخدم الذكاء الاصطناعي لتقديم تجربة تعلم شخصية وممتعة. 
            قصص تفاعلية، محادثات ذكية، وتحديات مباشرة تجعل التعلم أكثر فعالية.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/assessment"
              className="w-full sm:w-auto bg-white text-primary-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center"
            >
              <Brain className="ml-2 h-6 w-6" />
              اختبر مستواك مجاناً
            </Link>
            <Link
              href="#features"
              className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center"
            >
              اكتشف المزيد
            </Link>
          </div>
        </div>

        {/* الميزات الرئيسية */}
        <div id="features" className="mt-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={BookOpen}
            title="قصص تفاعلية"
            description="اقرأ قصصاً ممتعة تتغير نهايتها بناءً على اختياراتك اللغوية"
            color="from-blue-400 to-blue-600"
          />
          <FeatureCard
            icon={MessageCircle}
            title="محادثة ذكية"
            description="تحدث مع شخصيات افتراضية ذكية تصحح أخطاءك بأسلوب محفز"
            color="from-purple-400 to-purple-600"
          />
          <FeatureCard
            icon={Trophy}
            title="تحديات مباشرة"
            description="نافس أصدقاءك أو لاعبين من حول العالم في تحديات لغوية"
            color="from-orange-400 to-orange-600"
          />
          <FeatureCard
            icon={Brain}
            title="تقييم ذكي"
            description="اختبار تكيفي يحدد مستواك بدقة ويوصي بخطة تعلم مخصصة"
            color="from-green-400 to-green-600"
          />
        </div>

        {/* إحصائيات */}
        <div className="mt-32 bg-white/10 backdrop-blur-lg rounded-3xl p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <StatItem number="+10,000" label="مستخدم نشط" />
            <StatItem number="+500,000" label="كلمة مُتعلمة" />
            <StatItem number="+50,000" label="قصة مكتملة" />
            <StatItem number="4.9" label="تقييم المستخدمين" />
          </div>
        </div>

        {/* دعوة للعمل */}
        <div className="mt-32 text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            جاهز لبدء رحلتك التعليمية؟
          </h3>
          <p className="text-xl text-gray-200 mb-8">
            انضم إلى آلاف المتعلمين الذين يحققون نتائج مذهلة مع LinguaQuest
          </p>
          <Link
            href="/api/auth/signup"
            className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-12 py-5 rounded-full font-bold text-xl hover:shadow-2xl hover:-translate-y-1 transition-all"
          >
            ابدأ الآن - مجاني تماماً
          </Link>
        </div>
      </main>

      {/* التذييل */}
      <footer className="mt-32 border-t border-white/10 py-12">
        <div className="container mx-auto px-4 text-center text-gray-300">
          <p>&copy; 2024 LinguaQuest. جميع الحقوق محفوظة.</p>
          <div className="mt-4 flex items-center justify-center space-x-6 space-x-reverse">
            <Link href="#" className="hover:text-white transition-colors">سياسة الخصوصية</Link>
            <Link href="#" className="hover:text-white transition-colors">شروط الاستخدام</Link>
            <Link href="#" className="hover:text-white transition-colors">اتصل بنا</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

// مكون بطاقة الميزة
function FeatureCard({
  icon: Icon,
  title,
  description,
  color,
}: {
  icon: any;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <div className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all hover:-translate-y-2 cursor-pointer border border-white/10">
      <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${color} mb-6 group-hover:scale-110 transition-transform`}>
        <Icon className="h-8 w-8 text-white" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-gray-300 leading-relaxed">{description}</p>
    </div>
  );
}

// مكون الإحصائية
function StatItem({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-4xl md:text-5xl font-bold text-white mb-2">{number}</div>
      <div className="text-gray-300">{label}</div>
    </div>
  );
}
