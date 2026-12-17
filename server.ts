import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.use(express.json({ limit: '1mb' }));

const hasGeminiKey = Boolean(
  process.env.GEMINI_API_KEY &&
    process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY' &&
    process.env.GEMINI_API_KEY.trim().length > 10
);

const aiClient = hasGeminiKey
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const aiAssistSchema = z.object({
  action: z.enum([
    'improve_summary',
    'improve_project',
    'suggest_skills',
    'rewrite_experience',
    'check_grammar',
  ]),
  roleTitle: z.string().max(160).optional().default(''),
  text: z.string().max(4000).optional().default(''),
  skills: z.array(z.string().max(80)).max(50).optional().default([]),
  context: z.string().max(2000).optional().default(''),
});

const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(3000),
});

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean(aiClient),
    contactMode: 'demo',
  });
});

app.post('/api/ai-assist', async (req, res) => {
  const parsed = aiAssistSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: 'Invalid request payload',
      details: parsed.error.flatten(),
    });
  }

  if (!aiClient) {
    return res.json({
      mode: 'demo',
      aiConfigured: false,
      suggestion: null,
    });
  }

  const { action, roleTitle, text, skills, context } = parsed.data;

  const systemInstruction = `You are a concise, accurate resume writing editor for ResumeSpark AI.
STRICT RULES:
1. Never invent, fabricate, or add unstated companies, degrees, years of experience, certifications, awards, or numerical metrics/percentages.
2. Only improve clarity, grammar, action verbs, structure, and conciseness using facts present in the user's input.
3. Return valid JSON matching the requested schema.`;

  let prompt = '';
  if (action === 'improve_summary') {
    prompt = `Improve this candidate professional summary for the target role "${roleTitle || 'Applicant'}". Keep it 2 to 4 crisp sentences in third-person or implied first-person without "I/my". Do not add unstated numbers or achievements.\n\nCurrent Summary:\n${text}\n\nKnown Skills: ${skills.join(', ')}\nAdditional Context: ${context}`;
  } else if (action === 'improve_project') {
    prompt = `Improve this resume project description so it starts with strong action verbs and clearly highlights what was built and which technologies were used. Do not invent metrics.\n\nProject Description:\n${text}\n\nTechnologies/Context: ${context}`;
  } else if (action === 'rewrite_experience') {
    prompt = `Rewrite these work experience bullet points for clarity, strong action verbs, and scannability. Separate bullet points with newlines starting with "- ". Do not fabricate numerical outcomes.\n\nResponsibilities:\n${text}\n\nRole/Context: ${roleTitle} ${context}`;
  } else if (action === 'suggest_skills') {
    prompt = `Based strictly on the target role "${roleTitle}", current skills [${skills.join(', ')}], and project/education context "${context}", suggest 6 to 10 relevant, realistic technical or professional skills NOT already in the current skills list. Return them in suggestedItems.`;
  } else if (action === 'check_grammar') {
    prompt = `Review the following resume text for grammar, punctuation, passive phrasing, and clarity issues. Provide a corrected version in "improvedText" and a short list of specific observations in "notes".\n\nText:\n${text}`;
  }

  try {
    const interaction = await aiClient.interactions.create({
      model: 'gemini-4-hydrogen',
      input: prompt,
      system_instruction: systemInstruction,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            improvedText: { type: 'string' },
            suggestedItems: {
              type: 'array',
              items: { type: 'string' },
            },
            notes: {
              type: 'array',
              items: { type: 'string' },
            },
          },
          required: ['improvedText', 'suggestedItems', 'notes'],
        },
      },
    });

    const raw = interaction.output_text?.trim() || '{}';
    const parsedOutput = JSON.parse(raw);

    return res.json({
      mode: 'ai',
      aiConfigured: true,
      suggestion: {
        improvedText: typeof parsedOutput.improvedText === 'string' ? parsedOutput.improvedText : '',
        suggestedItems: Array.isArray(parsedOutput.suggestedItems) ? parsedOutput.suggestedItems : [],
        notes: Array.isArray(parsedOutput.notes) ? parsedOutput.notes : [],
      },
    });
  } catch (err) {
    console.error('Gemini API error:', err);
    return res.status(502).json({
      mode: 'demo',
      aiConfigured: true,
      error: 'AI service could not complete the request. Falling back to Demo Mode.',
    });
  }
});

app.post('/api/contact', (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: 'Please check all contact form fields.',
      details: parsed.error.flatten(),
    });
  }

  return res.json({
    mode: 'demo',
    validated: true,
    note: 'Demo Mode: Inquiry validated locally. No outbound email service is connected in this preview; use the email draft button if you wish to send an email directly.',
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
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
    console.log(`ResumeSpark AI server running on http://localhost:${PORT}`);
  });
}

startServer();
