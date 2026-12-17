import { z } from 'zod';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
}

const contactSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(3000),
});

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      error: 'Please check all contact form fields.',
      details: parsed.error.flatten(),
    });
  }

  return res.status(200).json({
    mode: 'demo',
    validated: true,
    note: 'Demo Mode: Inquiry validated locally. No outbound email service is connected in this preview; use the email draft button if you wish to send an email directly.',
  });
}
