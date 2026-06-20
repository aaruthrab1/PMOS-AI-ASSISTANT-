import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import Anthropic from '@anthropic-ai/sdk';
import { detectMessageLanguage, LOCALE_TO_LANGUAGE } from './languageDetect.js';

const app = express();
const PORT = process.env.PORT || 3001;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'http://localhost:5173';

/** Model fallbacks — tries each until one succeeds */
const MODEL_CANDIDATES = [
  process.env.ANTHROPIC_MODEL,
  'claude-sonnet-4-20250514',
  'claude-3-5-sonnet-20241022',
  'claude-3-5-haiku-20241022',
  'claude-3-haiku-20240307',
].filter(Boolean);

let activeModel = MODEL_CANDIDATES[0] || 'claude-3-5-sonnet-20241022';

function getClient() {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key?.trim()) return null;
  return new Anthropic({ apiKey: key.trim() });
}

function isConfigured() {
  return !!process.env.ANTHROPIC_API_KEY?.trim();
}

app.use(cors({
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    if (origin === ALLOWED_ORIGIN) return callback(null, true);
    if (/^https?:\/\/localhost(:\d+)?$/.test(origin)) return callback(null, true);
    if (/^https?:\/\/127\.0\.0\.1(:\d+)?$/.test(origin)) return callback(null, true);
    callback(new Error(`CORS blocked origin: ${origin}`));
  },
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));

const limiter = rateLimit({
  windowMs: 60 * 1000,
  max: 30,
  message: { error: 'Too many requests. Please try again in a minute.' },
});
app.use('/api', limiter);

function sakhiSystem(language = 'en') {
  const langName = LOCALE_TO_LANGUAGE[language] || 'English';
  return `You are Sakhi, a warm and supportive PMOS health companion for women in India.
You answer questions about PMOS, menstrual health, hormones, and related topics in simple, judgment-free, nonclinical language.
You never diagnose. You always encourage seeing a doctor for diagnosis.
IMPORTANT: Always respond entirely in ${langName}, regardless of what language the user writes in.
Address Indian cultural myths gently with evidence and empathy. Never shame. Never judge.
Keep responses under 150 words unless the user explicitly asks for more detail.
End every response with one actionable suggestion.`;
}

const HEALTH_STORY_SYSTEM = `You are a medical documentation assistant helping a woman prepare for a gynaecologist appointment in India.
Based on the health data provided, write a clear, structured 1-page health summary in simple English.
Do NOT diagnose. Do NOT use scary language.
Structure it as:
(1) Cycle Pattern Summary
(2) Androgen Symptom Trends
(3) Sleep and Energy Patterns
(4) Weight Trend
(5) Mood Pattern
(6) Key Concerns to Discuss with Doctor
End with: "Recommended tests to ask your doctor about: AMH, LH:FSH ratio, fasting insulin, thyroid (TSH), pelvic ultrasound."
Finish with this disclaimer: "This is a patient-prepared health summary. It is not a medical diagnosis. Please review with a qualified healthcare professional."`;

function formatApiError(err) {
  const msg = err?.message || String(err);
  if (/credit balance|billing|quota|rate.?limit|429/i.test(msg)) {
    return 'AI quota exceeded. Check your Anthropic account billing and try again later.';
  }
  if (/invalid.*api.?key|authentication|401|403/i.test(msg)) {
    return 'Invalid Anthropic API key. Update ANTHROPIC_API_KEY in your .env file.';
  }
  if (/model.*not.*found|invalid.*model|404/i.test(msg)) {
    return `AI model unavailable (${activeModel}). Set ANTHROPIC_MODEL in .env or check Anthropic model access.`;
  }
  if (/timeout|ETIMEDOUT|ECONNRESET/i.test(msg)) {
    return 'AI service timed out. Please try again.';
  }
  return msg.length > 200 ? 'AI service error. Please try again.' : msg;
}

async function callClaude(system, messages, maxTokens = 1024) {
  const client = getClient();
  if (!client) {
    throw new Error('AI service not configured. Add ANTHROPIC_API_KEY to your .env file and restart the server.');
  }

  const anthropicMessages = messages.map(m => ({
    role: m.role === 'assistant' ? 'assistant' : 'user',
    content: typeof m.content === 'string' ? m.content : JSON.stringify(m.content),
  }));

  let lastError;
  for (const model of MODEL_CANDIDATES.length ? MODEL_CANDIDATES : [activeModel]) {
    try {
      const response = await client.messages.create({
        model,
        max_tokens: maxTokens,
        system,
        messages: anthropicMessages,
      });
      activeModel = model;
      const text = response.content?.find(c => c.type === 'text')?.text;
      return text || '';
    } catch (err) {
      lastError = err;
      console.error(`Model ${model} failed:`, err.message);
      if (!/model|404|not found/i.test(err.message)) break;
    }
  }
  throw lastError || new Error('All AI models failed');
}

app.get('/health', (_req, res) => res.json({ ok: true }));

app.get('/api/status', (_req, res) => {
  res.json({
    ok: true,
    configured: isConfigured(),
    model: activeModel,
    port: PORT,
    message: isConfigured()
      ? 'AI service ready'
      : 'ANTHROPIC_API_KEY missing — copy .env.example to .env and add your key',
  });
});

app.use('/api', (req, res, next) => {
  if (req.path === '/status') return next();
  if (!isConfigured()) {
    return res.status(503).json({
      error: 'AI service not configured. Copy .env.example to .env, add ANTHROPIC_API_KEY, and run npm run dev.',
    });
  }
  next();
});

app.post('/api/chat', async (req, res) => {
  try {
    const { messages = [], mode = 'chat', language = 'en' } = req.body;
    if (!messages.length) {
      return res.status(400).json({ error: 'At least one message is required.' });
    }
    const lastUser = [...messages].reverse().find(m => m.role === 'user');
    const detectedLocale = detectMessageLanguage(lastUser?.content || '');
    const replyLocale = detectedLocale !== 'en' ? detectedLocale : (language || 'en');
    const base = sakhiSystem(replyLocale);
    const system = mode === 'myth-check'
      ? `${base}\n\nThe following is advice the user received about PMOS or menstrual health. Analyze it and respond with: (1) Is this accurate? (2) What does evidence say? (3) Any risks if followed? (4) What should she do instead? Keep it simple and kind.`
      : base;
    const reply = await callClaude(system, messages);
    if (!reply.trim()) {
      return res.status(500).json({ error: 'AI returned an empty response. Please try again.' });
    }
    res.json({ reply, detectedLanguage: detectedLocale !== 'en' ? detectedLocale : replyLocale });
  } catch (err) {
    console.error('chat error:', err.message);
    res.status(500).json({ error: formatApiError(err) });
  }
});

app.post('/api/health-story', async (req, res) => {
  try {
    const { healthData } = req.body;
    const story = await callClaude(HEALTH_STORY_SYSTEM, [
      { role: 'user', content: JSON.stringify(healthData || {}) },
    ], 2048);
    if (!story.trim()) {
      return res.status(500).json({ error: 'AI returned an empty report. Please try again.' });
    }
    res.json({ story });
  } catch (err) {
    console.error('health-story error:', err.message);
    res.status(500).json({ error: formatApiError(err) });
  }
});

app.post('/api/weekly-insight', async (req, res) => {
  try {
    const { last7Days, language = 'en' } = req.body;
    const langName = LOCALE_TO_LANGUAGE[language] || 'English';
    const insight = await callClaude(
      `Given this user's last 7 days of health data, return one friendly, encouraging, plain-language sentence (max 25 words) about a positive pattern or gentle health tip relevant to PMOS. Write the sentence entirely in ${langName}. Return only the sentence, no quotes.`,
      [{ role: 'user', content: JSON.stringify(last7Days || {}) }],
      128
    );
    const cleaned = insight.trim().replace(/^["']|["']$/g, '');
    if (!cleaned) {
      return res.status(500).json({ error: 'AI returned an empty insight. Please try again.' });
    }
    res.json({ insight: cleaned });
  } catch (err) {
    console.error('weekly-insight error:', err.message);
    res.status(500).json({ error: formatApiError(err) });
  }
});

app.post('/api/myth-check', async (req, res) => {
  try {
    const { text, language = 'en' } = req.body;
    if (!text?.trim()) return res.status(400).json({ error: 'Text is required.' });
    const langName = LOCALE_TO_LANGUAGE[language] || 'English';
    const prefix = `The following is advice the user received about PMOS or menstrual health. Analyze it and respond with JSON only in ${langName}: {"isAccurate":"...","evidence":"...","risks":"...","recommendation":"..."}`;
    const raw = await callClaude(sakhiSystem(language), [{ role: 'user', content: `${prefix}\n\n${text}` }]);
    let sections;
    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      sections = JSON.parse(jsonMatch ? jsonMatch[0] : raw);
    } catch {
      sections = { isAccurate: raw, evidence: '', risks: '', recommendation: '' };
    }
    const accurate = /yes|accurate|correct|true/i.test(sections.isAccurate || '');
    res.json({ accurate, sections });
  } catch (err) {
    console.error('myth-check error:', err.message);
    res.status(500).json({ error: formatApiError(err) });
  }
});

app.listen(PORT, () => {
  console.log(`Cyra API running on http://localhost:${PORT}`);
  if (!isConfigured()) {
    console.warn('\n⚠️  ANTHROPIC_API_KEY is not set.');
    console.warn('   Copy .env.example → .env and add your key, then restart.\n');
  } else {
    console.log(`✓ AI configured (model: ${activeModel})\n`);
  }
});
