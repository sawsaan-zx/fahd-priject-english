# 🌟 LinguaQuest - منصة تعلم الإنجليزية الذكية

## 📖 نظرة عامة

**LinguaQuest** هو تطبيق ويب متكامل لتعلم اللغة الإنجليزية باستخدام أحدث التقنيات والطرق المبتكرة في التعليم. يجمع التطبيق بين الذكاء الاصطناعي، التعلم التفاعلي، والتلعيب (Gamification) لتقديم تجربة تعليمية فريدة وفعالة.

## ✨ الميزات الفريدة

### 1. 🧠 تقييم مستوى ذكي
- اختبار تكيفي يتكيف مع إجابات المستخدم (A1-C2)
- تحليل مفصل لنقاط القوة والضعف

### 2. 🎮 طرق تعلم مبتكرة
- **القصص التفاعلية**: نهايات متعددة بناءً على اختياراتك
- **التعلم العاطفي**: تحليل المشاعر من الصوت والنص
- **التعلم بالصورة**: توليد قصص من الصور
- **الواقع المعزز**: تسمية الأشياء بالكاميرا
- **المحادثة مع AI**: شخصيات ذكية تصحح أخطاءك

### 3. 🏆 نظام المكافآت
- شارات وإنجازات يومية
- متجر داخلي للنقاط
- لوحة المتصدرين العالمية

### 4. 📱 العمل دون اتصال
- تخزين الدروس محلياً
- مزامنة تلقائية عند الاتصال

### 5. 🎯 وضع الانغماس الكامل
- واجهة إنجليزية كاملة
- ترجمة فورية بالنقر

## 🛠️ التقنيات المستخدمة

- **Frontend**: Next.js 14, React, TailwindCSS, Framer Motion
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL, Redis
- **Auth**: NextAuth.js (OAuth + Email)
- **AI**: OpenAI API, TensorFlow.js
- **Speech**: Web Speech API, Google Cloud STT/TTS
- **Real-time**: WebRTC, Socket.io

## 📦 التثبيت

### المتطلبات المسبقة
- Node.js 18+ 
- PostgreSQL 14+
- npm أو yarn

### خطوات التثبيت

1. استنساخ المشروع:
```bash
git clone <repository-url>
cd LinguaQuest
```

2. تثبيت المكتبات:
```bash
npm install
```

3. إعداد قاعدة البيانات:
```bash
npx prisma generate
npx prisma db push
```

4. إعداد متغيرات البيئة:
```bash
cp .env.example .env
```

5. تشغيل التطبيق:
```bash
npm run dev
```

التطبيق سيعمل على: `http://localhost:3000`

## 🔑 إعداد مفاتيح API

انسخ ملف `.env.example` إلى `.env` وأضف مفاتيحك:

```env
# OpenAI API
OPENAI_API_KEY=sk-your-key-here

# Google Cloud (Speech-to-Text & Text-to-Speech)
GOOGLE_APPLICATION_CREDENTIALS=./google-credentials.json
GOOGLE_CLOUD_PROJECT_ID=your-project-id

# NextAuth
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000

# Database
DATABASE_URL="postgresql://user:password@localhost:5432/linguaquest"

# Redis (اختياري للتخزين المؤقت)
REDIS_URL="redis://localhost:6379"
```

## 📁 هيكل المشروع

```
LinguaQuest/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── auth/          # المصادقة
│   │   ├── assessment/    # اختبار المستوى
│   │   ├── stories/       # القصص التفاعلية
│   │   ├── chat/          # المحادثة مع AI
│   │   └── speech/        # معالجة الصوت
│   ├── dashboard/         # لوحة التحكم
│   ├── learn/             # صفحات التعلم
│   ├── challenge/         # التحديات المباشرة
│   └── immersion/         # وضع الانغماس
├── components/            # مكونات React
│   ├── ui/               # مكونات الواجهة
│   ├── learning/         # مكونات التعلم
│   └── game/             # عناصر التلعيب
├── lib/                   # دوال مساعدة
├── prisma/                # Schema قاعدة البيانات
├── public/                # الملفات الثابتة
└── styles/                # ملفات CSS
```

## 🎯 خارطة الطريق

- [x] هيكل المشروع الأساسي
- [ ] نظام المصادقة الكامل
- [ ] اختبار المستوى التكيفي
- [ ] محرك القصص التفاعلية
- [ ] نظام المحادثة الصوتية
- [ ] تحديات الوقت الحقيقي
- [ ] تطبيق الجوال (PWA)

## 📝 الترخيص

MIT License

## 👥 المساهمة

نرحب بالمساهمات! يرجى قراءة دليل المساهمة قبل البدء.

---

**تم التطوير بحب ❤️ لتعليم اللغة الإنجليزية بطريقة مبتكرة**
