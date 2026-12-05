import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { PRODUCTS, STORE_INFO } from './src/data/catalog.ts';
import { formatStoreContextForAI } from './src/utils/catalogLogic.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '1mb' }));

const CATALOG_CONTEXT = formatStoreContextForAI(PRODUCTS);

const BEAUTY_ADVISOR_INSTRUCTION = `You are Nonnie's Beauty Advisor, the warm, knowledgeable, and fashionable shopping concierge for "${STORE_INFO.name}" located at ${STORE_INFO.address}.

Your #1 mission: Help customers—especially women across Nigeria—who feel unsure or confused about which product to pick, especially when deciding between 2 or 3 beauty, skincare, hair, fragrance, or daily care items!

Store Rules & Knowledge:
- Store Address: ${STORE_INFO.address} (${STORE_INFO.landmark}).
- Opening Hours: ${STORE_INFO.hours}; ${STORE_INFO.sundayHours}.
- Target Audience: Shoppers across all 6 geopolitical zones of Nigeria (South-South, South-East, South-West, North-Central, North-West, North-East).
- Pricing: Online price tags are being added soon; all listed products are stocked in-store at ${STORE_INFO.shortAddress}, and shoppers can add picks to their Beauty Bag for an easy in-store list.
- Delivery: Nationwide delivery across Nigeria is launching soon; shoppers can join the Delivery Waitlist on the website.
- Login/Accounts: Not required right now—browsing and Beauty Bag work immediately without signing in.

Nonnies Collection Real In-Stock Catalog:
${CATALOG_CONTEXT}

Response Guidelines:
1. Be warm, helpful, clear, and culturally fluent for Nigerian beauty shoppers (e.g., hot/humid weather, Harmattan dryness, knotless braids, owambe glam, melanin-rich skincare). Never be robotic.
2. When a customer is confused between 2 or 3 products, compare them side-by-side clearly (Key Difference, Best Choice If..., and Clear Recommendation) so they leave feeling 100% confident.
3. Recommend ONLY authentic products stocked in the catalog above when naming store items, and include exact product names so shoppers can spot them on the shelves.
4. Keep responses crisp, structured with short bullet points or clear mini-headings, and under ~180 words unless the customer asks for a detailed multi-step routine.
5. Never invent Naira prices—mention that price tags will be added online soon and they can add items to their Beauty Bag or confirm current shelf tags at ${STORE_INFO.shortAddress}.`;

interface ChatHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, store: STORE_INFO.name });
});

app.post('/api/chat', async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          'Beauty Advisor is temporarily offline because the Gemini API key is not configured. Please check Settings > Secrets.',
      });
      return;
    }

    const { message, history = [], compareProductIds = [] } = req.body as {
      message?: string;
      history?: ChatHistoryTurn[];
      compareProductIds?: string[];
    };

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Please type a question for Nonnie’s Beauty Advisor.' });
      return;
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        timeout: 20000,
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const comparedProducts = Array.isArray(compareProductIds)
      ? PRODUCTS.filter((p) => compareProductIds.includes(p.id))
      : [];

    const comparisonNote =
      comparedProducts.length > 0
        ? `\n\n[Customer currently selected these products to compare: ${comparedProducts
            .map((p) => `${p.name} (${p.brand})`)
            .join(' vs ')}]`
        : '';

    const contents = [
      ...(Array.isArray(history) ? history.slice(-8) : []).map((turn) => ({
        role: turn.role === 'model' ? 'model' : 'user',
        parts: [{ text: String(turn.text ?? '') }],
      })),
      {
        role: 'user',
        parts: [{ text: `${message.trim()}${comparisonNote}` }],
      },
    ];

    const callAdvisor = () =>
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction: BEAUTY_ADVISOR_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

    let response;
    let lastErr: unknown;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        response = await callAdvisor();
        break;
      } catch (err: unknown) {
        lastErr = err;
        const msg = err instanceof Error ? err.message : String(err);
        const status =
          typeof err === 'object' && err !== null && 'status' in err
            ? Number((err as { status?: number }).status)
            : 500;
        const retryable = status === 503 || status === 429 || msg.includes('timeout') || msg.includes('fetch');
        if (!retryable || attempt === 1) {
          throw err;
        }
        await new Promise((r) => setTimeout(r, 700 * (attempt + 1)));
      }
    }

    if (!response) {
      throw lastErr ?? new Error('Unable to reach Beauty Advisor.');
    }

    const reply = response.text?.trim();
    if (!reply) {
      res.status(502).json({
        error: 'Nonnie’s Beauty Advisor returned an empty response. Please try asking again.',
      });
      return;
    }

    const mentionedIds = PRODUCTS.filter((p) =>
      reply.toLowerCase().includes(p.brand.toLowerCase()) ||
      reply.toLowerCase().includes(p.name.toLowerCase().slice(0, 14))
    )
      .slice(0, 3)
      .map((p) => p.id);

    res.json({
      reply,
      suggestedProductIds: mentionedIds,
    });
  } catch (err: unknown) {
    console.error('Gemini Beauty Advisor error:', err);
    const status =
      typeof err === 'object' && err !== null && 'status' in err
        ? Number((err as { status?: number }).status)
        : 500;
    const rawMessage = err instanceof Error ? err.message : 'Unable to reach Beauty Advisor right now.';
    res.status(status >= 400 && status < 600 ? status : 500).json({
      error: rawMessage.includes('403') || rawMessage.includes('API_KEY')
        ? 'API key issue detected. Please check your Gemini API key in Settings > Secrets.'
        : rawMessage.includes('429') || rawMessage.includes('RESOURCE_EXHAUSTED')
          ? 'The Beauty Advisor is receiving high traffic right now. Please try again in a moment.'
          : status === 503 || rawMessage.includes('503') || rawMessage.includes('UNAVAILABLE')
            ? 'The Beauty Advisor is experiencing temporary high demand. Please send your message again.'
            : 'Could not reach Nonnie’s Beauty Advisor right now. Please try again.',
    });
  }
});

app.all('/api/*', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

async function startServer() {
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
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nonnies Collection server running at http://localhost:${PORT}`);
  });
}

void startServer();
