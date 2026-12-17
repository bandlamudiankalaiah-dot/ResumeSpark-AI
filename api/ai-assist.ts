import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
}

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

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const parsed = aiAssistSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: 'Invalid request payload',
      details: parsed.error.flatten(),
    });
  }

  const hasGeminiKey = Boolean(
    process.env.GEMINI_API_KEY &&
      process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY' &&
      process.env.GEMINI_API_KEY.trim().length > 10
  );

  if (!hasGeminiKey) {
    return res.status(200).json({
      mode: 'demo',
      aiConfigured: false,
      suggestion: null,
    });
  }

  const aiClient = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const { action, roleTitle, text, skills, context } = parsed.data;
  const systemInstruction = `You are a concise, accurate resume writing editor for ResumeSpark AI.
STRICT RULES:
1. Never invent, fabricate, or add unstated companies, degrees, years of experience, certifications, awards, or numerical metrics/percentages.
2. Only improve clarity, grammar, action verbs, structure, and conciseness using facts present in the user's input.
3. Return valid JSON matching the requested schema.`;

  let prompt = '';
  if (action === 'improve_summary') {
    prompt = `Improve this candidate professional summary for the target role "${roleTitle || 'Applicant'}". Keep it 2 to 4 crisp sentences without "I/my". Do not add unstated numbers.\n\nCurrent Summary:\n${text}\n\nKnown Skills: ${skills.join(', ')}\nAdditional Context: ${context}`;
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
            suggestedItems: { type: 'array', items: { type: 'string' } },
            notes: { type: 'array', items: { type: 'string' } },
          },
          required: ['improvedText', 'suggestedItems', 'notes'],
        },
      },
    });

    const raw = interaction.output_text?.trim() || '{}';
    const parsedOutput = JSON.parse(raw);

    return res.status(200).json({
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
}
