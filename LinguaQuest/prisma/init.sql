-- ============================================
-- LinguaQuest - SQL Schema
-- قاعدة بيانات PostgreSQL
-- ============================================

-- إنشاء الامتدادات المطلوبة
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- جدول المستخدمين
-- ============================================
CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('usr_' || gen_random_uuid()::text),
    name VARCHAR(255),
    email VARCHAR(255) UNIQUE NOT NULL,
    "emailVerified" TIMESTAMP,
    image TEXT,
    password TEXT,
    level VARCHAR(10) DEFAULT 'A1',
    points INTEGER DEFAULT 0,
    streak INTEGER DEFAULT 0,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- جداول NextAuth
-- ============================================
CREATE TABLE accounts (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('acc_' || gen_random_uuid()::text),
    "userId" VARCHAR(255) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(255) NOT NULL,
    provider VARCHAR(255) NOT NULL,
    "providerAccountId" VARCHAR(255) NOT NULL,
    refresh_token TEXT,
    access_token TEXT,
    expires_at INTEGER,
    token_type VARCHAR(255),
    scope VARCHAR(255),
    id_token TEXT,
    session_state VARCHAR(255),
    UNIQUE(provider, "providerAccountId")
);

CREATE TABLE sessions (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('ses_' || gen_random_uuid()::text),
    "sessionToken" VARCHAR(255) UNIQUE NOT NULL,
    "userId" VARCHAR(255) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    expires TIMESTAMP NOT NULL
);

CREATE TABLE verification_tokens (
    identifier VARCHAR(255) NOT NULL,
    token VARCHAR(255) UNIQUE NOT NULL,
    expires TIMESTAMP NOT NULL
);

-- ============================================
-- تقييم المستوى
-- ============================================
CREATE TABLE assessments (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('asm_' || gen_random_uuid()::text),
    "userId" VARCHAR(255) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    level VARCHAR(10) NOT NULL,
    score INTEGER NOT NULL,
    strengths JSONB NOT NULL,
    weaknesses JSONB NOT NULL,
    details JSONB NOT NULL,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- تقدم المستخدم
-- ============================================
CREATE TABLE user_progress (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('upr_' | gen_random_uuid()::text),
    "userId" VARCHAR(255) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    skill VARCHAR(50) NOT NULL,
    xp INTEGER DEFAULT 0,
    exercises INTEGER DEFAULT 0,
    correct INTEGER DEFAULT 0,
    UNIQUE("userId", date, skill)
);

-- ============================================
-- الإنجازات والشارات
-- ============================================
CREATE TABLE achievements (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('ach_' || gen_random_uuid()::text),
    name VARCHAR(255) UNIQUE NOT NULL,
    description TEXT NOT NULL,
    icon VARCHAR(255) NOT NULL,
    points INTEGER DEFAULT 0,
    category VARCHAR(50) NOT NULL,
    requirement JSONB NOT NULL
);

CREATE TABLE user_achievements (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('uac_' || gen_random_uuid()::text),
    "userId" VARCHAR(255) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    "achievementId" VARCHAR(255) NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
    "unlockedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE("userId", "achievementId")
);

-- ============================================
-- نظام تكرار الكلمات
-- ============================================
CREATE TABLE vocabulary (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('voc_' || gen_random_uuid()::text),
    "userId" VARCHAR(255) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    word VARCHAR(255) NOT NULL,
    translation VARCHAR(255),
    definition TEXT,
    example TEXT,
    "imageUrl" TEXT,
    "audioUrl" TEXT,
    "easeFactor" FLOAT DEFAULT 2.5,
    interval INTEGER DEFAULT 0,
    repetitions INTEGER DEFAULT 0,
    "nextReview" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "correctCount" INTEGER DEFAULT 0,
    "wrongCount" INTEGER DEFAULT 0,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE("userId", word)
);

-- ============================================
-- القصص التفاعلية
-- ============================================
CREATE TABLE stories (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('sto_' || gen_random_uuid()::text),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    level VARCHAR(10) NOT NULL,
    category VARCHAR(50) NOT NULL,
    content JSONB NOT NULL,
    "imageUrl" TEXT,
    "audioUrl" TEXT,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE story_progress (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('stp_' || gen_random_uuid()::text),
    "userId" VARCHAR(255) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    "storyId" VARCHAR(255) NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
    "currentChapter" INTEGER DEFAULT 0,
    choices JSONB DEFAULT '[]',
    completed BOOLEAN DEFAULT false,
    score INTEGER DEFAULT 0,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE("userId", "storyId")
);

-- ============================================
-- التحديات المباشرة
-- ============================================
CREATE TABLE challenges (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('cha_' || gen_random_uuid()::text),
    "hostId" VARCHAR(255) NOT NULL REFERENCES users(id),
    type VARCHAR(50) NOT NULL,
    mode VARCHAR(50) NOT NULL,
    status VARCHAR(50) DEFAULT 'waiting',
    "maxPlayers" INTEGER DEFAULT 2,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "startedAt" TIMESTAMP,
    "endedAt" TIMESTAMP
);

CREATE TABLE challenge_participants (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('chp_' || gen_random_uuid()::text),
    "challengeId" VARCHAR(255) NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
    "userId" VARCHAR(255) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    score INTEGER DEFAULT 0,
    rank INTEGER,
    "joinedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE("challengeId", "userId")
);

CREATE TABLE challenge_questions (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('chq_' || gen_random_uuid()::text),
    "challengeId" VARCHAR(255) NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    options JSONB NOT NULL,
    "correctAnswer" VARCHAR(255) NOT NULL,
    "order" INTEGER NOT NULL,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE challenge_results (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('chr_' || gen_random_uuid()::text),
    "challengeId" VARCHAR(255) NOT NULL REFERENCES challenges(id) ON DELETE CASCADE,
    "participantId" VARCHAR(255) NOT NULL,
    "questionId" VARCHAR(255) NOT NULL REFERENCES challenge_questions(id),
    answer VARCHAR(255) NOT NULL,
    "isCorrect" BOOLEAN NOT NULL,
    "timeSpent" INTEGER NOT NULL,
    "answeredAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- اليوميات الصوتية
-- ============================================
CREATE TABLE diary_entries (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('dia_' || gen_random_uuid()::text),
    "userId" VARCHAR(255) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    "audioUrl" TEXT,
    transcript TEXT,
    corrections JSONB,
    feedback TEXT,
    emotions JSONB,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- إعدادات المستخدم
-- ============================================
CREATE TABLE user_settings (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('use_' || gen_random_uuid()::text),
    "userId" VARCHAR(255) UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    language VARCHAR(10) DEFAULT 'ar',
    notifications BOOLEAN DEFAULT true,
    "dailyGoal" INTEGER DEFAULT 15,
    "reminderTime" VARCHAR(10),
    "immersionMode" BOOLEAN DEFAULT false,
    "soundEffects" BOOLEAN DEFAULT true,
    "darkMode" BOOLEAN DEFAULT false,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- سجل النشاطات
-- ============================================
CREATE TABLE activity_logs (
    id VARCHAR(255) PRIMARY KEY DEFAULT ('act_' || gen_random_uuid()::text),
    "userId" VARCHAR(255) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    action VARCHAR(255) NOT NULL,
    details JSONB,
    ip VARCHAR(50),
    "userAgent" TEXT,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- الفهارس (Indexes)
-- ============================================
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_assessments_user ON assessments("userId");
CREATE INDEX idx_user_progress_user ON user_progress("userId");
CREATE INDEX idx_vocabulary_user ON vocabulary("userId");
CREATE INDEX idx_vocabulary_review ON vocabulary("nextReview");
CREATE INDEX idx_story_progress_user ON story_progress("userId");
CREATE INDEX idx_challenges_status ON challenges(status);
CREATE INDEX idx_activity_logs_user ON activity_logs("userId");
CREATE INDEX idx_activity_logs_created ON activity_logs("createdAt");

-- ============================================
-- البيانات الأولية (Seed Data)
-- ============================================

-- إدراج بعض الإنجازات الافتراضية
INSERT INTO achievements (name, description, icon, points, category, requirement) VALUES
('أول خطوات', 'أكمل أول درس لك', '🎯', 10, 'learning', '{"type": "complete_first_lesson"}'),
('بطل المفردات', 'تعلم 100 كلمة جديدة', '📚', 50, 'learning', '{"type": "learn_words", "count": 100}'),
('مستمع ماهر', 'أكمل 10 تمارين استماع', '👂', 30, 'learning', '{"type": "listening_exercises", "count": 10}'),
('أسبوع من الالتزام', 'حافظ على سلسلة 7 أيام', '🔥', 25, 'streak', '{"type": "streak", "days": 7}'),
('شهر من التفوق', 'حافظ على سلسلة 30 يوماً', '🏆', 100, 'streak', '{"type": "streak", "days": 30}'),
('فائز التحدي', 'فز في 5 تحديات مباشرة', '⚔️', 40, 'challenge', '{"type": "challenge_wins", "count": 5}'),
('حكّاء القصص', 'أكمل 10 قصص تفاعلية', '📖', 35, 'learning', '{"type": "stories_completed", "count": 10}'),
('متحدث طليق', 'سجل 50 دقيقة محادثة', '🎤', 45, 'speaking', '{"type": "speaking_minutes", "minutes": 50}');

-- ============================================
-- الدوال المخزنة (Stored Functions)
-- ============================================

-- دالة لتحديث وقت آخر تحديث للمستخدم
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW."updatedAt" = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- تطبيق الدالة على الجداول التي تحتوي على updatedAt
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_vocabulary_updated_at BEFORE UPDATE ON vocabulary
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_story_progress_updated_at BEFORE UPDATE ON story_progress
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_settings_updated_at BEFORE UPDATE ON user_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ملاحظات هامة:
-- ============================================
-- 1. تأكد من تشغيل هذا الملف بعد إنشاء قاعدة البيانات
-- 2. يمكنك استخدام Prisma Migrate بدلاً من SQL المباشر
-- 3. قم بتعديل القيم الافتراضية حسب احتياجاتك
-- 4. أضف بيانات تجريبية إضافية للاختبار
