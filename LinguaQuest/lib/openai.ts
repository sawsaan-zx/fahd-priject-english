import OpenAI from 'openai';

// تهيئة عميل OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * توليد أسئلة اختبار مستوى تكيفية
 */
export async function generateAssessmentQuestions(level: string, count: number = 10) {
  try {
    const prompt = `Generate ${count} English assessment questions for ${level} level.
    
    Each question should have:
    - id: unique identifier
    - type: "grammar" | "vocabulary" | "reading" | "listening"
    - question: the question text
    - options: array of 4 possible answers
    - correctAnswer: index of correct answer (0-3)
    - explanation: brief explanation in Arabic
    
    Return as JSON array only.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: 'You are an English language assessment expert.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('No response from OpenAI');

    const data = JSON.parse(content);
    return data.questions || data;
  } catch (error) {
    console.error('Error generating assessment questions:', error);
    throw error;
  }
}

/**
 * توليد قصة تفاعلية
 */
export async function generateInteractiveStory(level: string, theme?: string) {
  try {
    const prompt = `Create an interactive English story for ${level} level learners.
    ${theme ? `Theme: ${theme}` : ''}
    
    The story should have:
    - title: engaging title
    - description: brief description
    - chapters: array of chapter objects with:
      - id: chapter number
      - content: story text in English
      - arabicTranslation: optional translation
      - choices: array of 2-3 choices that affect the story
        - text: choice text
        - nextChapter: id of next chapter
        - points: points awarded for this choice
    - totalChapters: number of chapters
    - endings: number of possible endings
    
    Return as JSON object.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: 'You are a creative English teacher and storyteller.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.8,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('No response from OpenAI');

    return JSON.parse(content);
  } catch (error) {
    console.error('Error generating story:', error);
    throw error;
  }
}

/**
 * تحليل وتصحيح النطق
 */
export async function analyzeSpeech(transcript: string, expectedText?: string) {
  try {
    const prompt = `Analyze this English speech transcript: "${transcript}"
    ${expectedText ? `Expected text: "${expectedText}"` : ''}
    
    Provide:
    - accuracy: percentage score (0-100)
    - corrections: array of corrections needed
      - original: what was said
      - corrected: correct form
      - explanation: why it's wrong
    - strengths: what was done well
    - suggestions: areas for improvement
    - level: estimated CEFR level (A1-C2)
    
    Return as JSON object with Arabic explanations.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: 'You are an English pronunciation and grammar expert.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.5,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('No response from OpenAI');

    return JSON.parse(content);
  } catch (error) {
    console.error('Error analyzing speech:', error);
    throw error;
  }
}

/**
 * إنشاء حوار مع شخصية ذكية
 */
export async function createChatResponse(
  messages: Array<{ role: string; content: string }>,
  character?: string,
  level?: string
) {
  try {
    const systemPrompt = character 
      ? `You are ${character}, a friendly English conversation partner. 
         Talk naturally with the learner at ${level || 'intermediate'} level.
         Correct mistakes gently and encourage learning.`
      : `You are a helpful English tutor. 
         Help the learner practice English at ${level || 'intermediate'} level.
         Correct mistakes politely and provide explanations in Arabic when needed.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages
      ],
      temperature: 0.8,
      max_tokens: 500,
    });

    return {
      message: response.choices[0]?.message?.content || '',
      model: response.model,
    };
  } catch (error) {
    console.error('Error creating chat response:', error);
    throw error;
  }
}

/**
 * تحليل المشاعر من النص
 */
export async function analyzeEmotion(text: string) {
  try {
    const prompt = `Analyze the emotions in this text: "${text}"
    
    Provide:
    - primaryEmotion: main emotion detected
    - secondaryEmotions: other emotions present
    - intensity: 1-10 scale
    - confidence: percentage confidence
    - keywords: words that indicate emotions
    
    Return as JSON object.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: 'You are an emotion analysis expert.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.3,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('No response from OpenAI');

    return JSON.parse(content);
  } catch (error) {
    console.error('Error analyzing emotion:', error);
    throw error;
  }
}

/**
 * إنشاء تمارين يومية مخصصة
 */
export async function generateDailyExercises(level: string, weakAreas: string[]) {
  try {
    const prompt = `Create personalized daily English exercises for ${level} level.
    Focus areas: ${weakAreas.join(', ') || 'general improvement'}
    
    Generate:
    - vocabulary: 5 new words with definitions and examples
    - grammar: 3 grammar exercises
    - reading: 1 short passage with comprehension questions
    - listening: 1 dictation exercise (provide text)
    - speaking: 2 conversation prompts
    
    Return as JSON object with Arabic translations where helpful.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: 'You are an expert English curriculum designer.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('No response from OpenAI');

    return JSON.parse(content);
  } catch (error) {
    console.error('Error generating exercises:', error);
    throw error;
  }
}

export default openai;
