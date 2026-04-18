'use client';

import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Award, 
  BookOpen, 
  Target,
  Flame,
  Clock,
  Star
} from 'lucide-react';

export default function DashboardPage() {
  // بيانات تجريبية - سيتم جلبها من API لاحقاً
  const stats = {
    level: 'A2',
    points: 1250,
    streak: 7,
    wordsLearned: 156,
    hoursSpent: 12.5,
    exercisesCompleted: 48,
  };

  const recentActivities = [
    { id: 1, type: 'exercise', title: 'تمرين القواعد', points: 20, time: 'منذ ساعتين' },
    { id: 2, type: 'story', title: 'أنهيت قصة "The Magic Journey"', points: 50, time: 'منذ 5 ساعات' },
    { id: 3, type: 'challenge', title: 'فزت في تحدي المفردات', points: 100, time: 'أمس' },
    { id: 4, type: 'achievement', title: 'حصّلت على شارة "بطل الاستماع"', points: 75, time: 'أمس' },
  ];

  const dailyGoal = {
    current: 45,
    target: 60,
    percentage: 75,
  };

  return (
    <div className="space-y-6">
      {/* الترويسة */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            مرحباً بك في LinguaQuest! 👋
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            استمر في التقدم، أنت تفعل رائعاً!
          </p>
        </div>
      </div>

      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="المستوى الحالي"
          value={stats.level}
          icon={Award}
          color="bg-blue-500"
          trend="+1 مستوى هذا الشهر"
        />
        <StatCard
          title="النقاط"
          value={stats.points.toLocaleString()}
          icon={Star}
          color="bg-yellow-500"
          trend="+150 اليوم"
        />
        <StatCard
          title="أيام متتالية"
          value={`${stats.streak} يوم`}
          icon={Flame}
          color="bg-red-500"
          trend="أفضل رقم قياسي!"
        />
        <StatCard
          title="كلمات جديدة"
          value={stats.wordsLearned}
          icon={BookOpen}
          color="bg-green-500"
          trend="+12 هذا الأسبوع"
        />
      </div>

      {/* الهدف اليومي وساعات التعلم */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* الهدف اليومي */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <Target className="ml-2 h-5 w-5 text-primary-600" />
              الهدف اليومي
            </h3>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {dailyGoal.current} / {dailyGoal.target} دقيقة
            </span>
          </div>
          <div className="relative pt-1">
            <div className="flex mb-2 items-center justify-between">
              <div>
                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-primary-600 bg-primary-200 dark:bg-primary-900/30 dark:text-primary-400">
                  التقدم
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold inline-block text-primary-600 dark:text-primary-400">
                  {dailyGoal.percentage}%
                </span>
              </div>
            </div>
            <div className="overflow-hidden h-3 mb-4 text-xs flex rounded bg-primary-200 dark:bg-primary-900/30">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${dailyGoal.percentage}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-gradient-to-r from-primary-500 to-primary-600"
              />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {dailyGoal.target - dailyGoal.current} دقائق إضافية للوصول إلى هدفك!
            </p>
          </div>
        </motion.div>

        {/* ساعات التعلم */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <Clock className="ml-2 h-5 w-5 text-primary-600" />
              وقت التعلم
            </h3>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              هذا الأسبوع
            </span>
          </div>
          <div className="flex items-end justify-between h-40">
            {['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map((day, index) => {
              const height = Math.random() * 80 + 20;
              return (
                <div key={day} className="flex flex-col items-center flex-1">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    className={`w-full max-w-[30px] rounded-t-lg ${
                      index === 3 ? 'bg-gradient-to-t from-primary-600 to-primary-400' : 'bg-gray-200 dark:bg-gray-700'
                    }`}
                  />
                  <span className="mt-2 text-xs text-gray-500 dark:text-gray-400">{day}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
            إجمالي الوقت: <span className="font-semibold text-primary-600">{stats.hoursSpent} ساعة</span>
          </p>
        </motion.div>
      </div>

      {/* الأنشطة الأخيرة */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
            <TrendingUp className="ml-2 h-5 w-5 text-primary-600" />
            الأنشطة الأخيرة
          </h3>
          <button className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400">
            عرض الكل
          </button>
        </div>
        <div className="space-y-3">
          {recentActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer"
            >
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className={`p-2 rounded-lg ${
                  activity.type === 'exercise' ? 'bg-blue-100 text-blue-600' :
                  activity.type === 'story' ? 'bg-purple-100 text-purple-600' :
                  activity.type === 'challenge' ? 'bg-orange-100 text-orange-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  {activity.type === 'exercise' && <BookOpen className="h-4 w-4" />}
                  {activity.type === 'story' && <BookOpen className="h-4 w-4" />}
                  {activity.type === 'challenge' && <Trophy className="h-4 w-4" />}
                  {activity.type === 'achievement' && <Award className="h-4 w-4" />}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                +{activity.points} نقطة
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// مكون بطاقة الإحصائيات
function StatCard({
  title,
  value,
  icon: Icon,
  color,
  trend,
}: {
  title: string;
  value: string | number;
  icon: any;
  color: string;
  trend?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700 card-hover"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
        </div>
        <div className={`${color} p-3 rounded-lg`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
      {trend && (
        <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">{trend}</p>
      )}
    </motion.div>
  );
}
