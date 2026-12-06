import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface PracticeEnhanceBody {
  goal?: string;
  experience?: string;
  preferredTime?: string;
  daysPerWeek?: number;
  day1Title?: string;
  day1Focus?: string;
  day2Title?: string;
  day2Focus?: string;
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '16kb' }));

  /**
   * Optional Gemini enhancement for the Find My Practice preview.
   * When GEMINI_API_KEY is not configured or any upstream error occurs,
   * returns { enhanced: false } with HTTP 200 so the client seamlessly
   * keeps the deterministic local practice plan with zero user-facing errors.
   */
  app.post('/api/practice-plan', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(200).json({ enhanced: false });
      return;
    }

    const body = (req.body ?? {}) as PracticeEnhanceBody;
    const goal = String(body.goal ?? '').slice(0, 60);
    const experience = String(body.experience ?? '').slice(0, 40);
    const preferredTime = String(body.preferredTime ?? '').slice(0, 20);
    const daysPerWeek = Number(body.daysPerWeek) || 4;

    if (!goal || !experience) {
      res.status(200).json({ enhanced: false });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const prompt = [
        `Create warm, calm, general wellness guidance for a visitor at Sweat and Shine Fitness Studio (Yoga & Aerobics Studio in Nagla Laturi, Agra).`,
        `Visitor profile: Goal="${goal}", Experience="${experience}", Preferred Time="${preferredTime}", Days/week=${daysPerWeek}.`,
        `Write:`,
        `1. A warm 1-2 sentence personalized summary note mentioning yoga and/or aerobics and building steady weekly consistency.`,
        `2. A gentle coaching note (1 short sentence) for Day 1 ("${body.day1Title ?? 'Day 1'}: ${body.day1Focus ?? ''}").`,
        `3. A gentle coaching note (1 short sentence) for Day 2 ("${body.day2Title ?? 'Day 2'}: ${body.day2Focus ?? ''}").`,
        `Rules: Never give medical advice, never promise weight loss, keep tone calm, encouraging, and practical.`,
      ].join('\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING },
              day1Tip: { type: Type.STRING },
              day2Tip: { type: Type.STRING },
            },
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(200).json({ enhanced: false });
        return;
      }

      const parsed = JSON.parse(rawText) as {
        summary?: string;
        day1Tip?: string;
        day2Tip?: string;
      };

      res.status(200).json({
        enhanced: true,
        summary: typeof parsed.summary === 'string' ? parsed.summary : undefined,
        day1Tip: typeof parsed.day1Tip === 'string' ? parsed.day1Tip : undefined,
        day2Tip: typeof parsed.day2Tip === 'string' ? parsed.day2Tip : undefined,
      });
    } catch {
      res.status(200).json({ enhanced: false });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sweat and Shine Fitness Studio running at http://0.0.0.0:${PORT}`);
  });
}

createServer();
