import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const hasGeminiKey = () => {
  const key = process.env.GEMINI_API_KEY;
  return Boolean(key && key.trim() !== '' && key !== 'MY_GEMINI_API_KEY');
};

app.get('/api/historian/status', (_req, res) => {
  res.json({
    aiConfigured: hasGeminiKey(),
    mode: hasGeminiKey() ? 'ai' : 'knowledge-base',
  });
});

app.post('/api/historian', async (req, res) => {
  const { question } = req.body as { question?: string };

  if (!question || typeof question !== 'string' || question.trim().length < 2) {
    res.status(400).json({
      error: 'Сұрақты толық әрі түсінікті етіп жазыңыз.',
    });
    return;
  }

  if (!hasGeminiKey()) {
    res.status(503).json({
      error: 'AI қызметі конфигурацияланбаған. Тексерілген тарихи білім қоры қолданылады.',
      aiConfigured: false,
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const systemInstruction = `Сіз — "QAZAQSTAN — TIME GATE" цифрлық музейінің "Тарихшы AI" ғылыми кеңесшісісіз.
Міндетіңіз: Қазақстан тарихы бойынша сұрақтарға ТЕК ҚАЗАҚ ТІЛІНДЕ, таза әдеби тілмен, тарихи дәлдікпен жауап беру.
Қатаң ережелер:
1. Тек ғылыми тұрғыда расталған тарихи деректерге, даталарға және есімдерге сүйеніңіз (мысалы: e-history.kz, ҚР Ұлттық музейі, ҚР Ұлттық архиві, UNESCO деректері).
2. Дәйексіз аңыз бен тарихи фактіні анық ажыратып көрсетіңіз ("verificationNote" өрісінде нақтылаңыз).
3. Ешқашан ойдан дата, дәйексөз немесе құжат ойлап таппаңыз. Егер сұрақ Қазақстан тарихына қатысты болмаса, сыпайы түрде Қазақстан тарихы аясында сұрақ қоюды ұсыныңыз.
4. Күрделі ұғымдарды қарапайым әрі түсінікті етіп түсіндіріңіз.
5. Сәйкес келетін визуал идентификаторын таңдаңыз ("steppe", "golden_man", "turkic", "turkistan", "alash", "astana").`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: question.trim(),
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer: {
              type: Type.STRING,
              description: 'Қазақ тіліндегі толық, түсінікті және ғылыми негізделген тарихи жауап.',
            },
            dates: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Тақырыпқа қатысты негізгі тарихи даталар мен дәуірлер.',
            },
            keyFigures: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Тарихи тұлғалар тізімі.',
            },
            relatedTopics: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Оқырманға ұсынылатын сабақтас тарихи сұрақтар (қазақ тілінде).',
            },
            sources: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Сенімді дереккөз атаулары (мысалы: e-history.kz, ҚР Ұлттық музейі, ЮНЕСКО).',
            },
            verificationNote: {
              type: Type.STRING,
              description: 'Деректің ғылыми мәртебесі немесе аңыз бен деректің аражігі.',
            },
            suggestedVisual: {
              type: Type.STRING,
              description: 'Осы тақырыпқа сай визуал: steppe, golden_man, turkic, turkistan, alash, немесе astana.',
            },
          },
          required: ['answer', 'dates', 'keyFigures', 'relatedTopics', 'sources', 'verificationNote', 'suggestedVisual'],
        },
      },
    });

    const rawText = (response.text ?? '{}').trim();
    const parsed = JSON.parse(rawText);
    res.json({
      ...parsed,
      mode: 'ai',
    });
  } catch (err) {
    console.error('Gemini API error:', err);
    res.status(502).json({
      error: 'Сыртқы AI қызметіне қосылу сәтсіз аяқталды. Тексерілген жергілікті білім қорына ауысуға болады.',
    });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`QAZAQSTAN — TIME GATE server running at http://0.0.0.0:${port}`);
  });
}

startServer();
