interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
}

export default function handler(_req: unknown, res: ApiResponse) {
  const hasGeminiKey = Boolean(
    process.env.GEMINI_API_KEY &&
      process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY' &&
      process.env.GEMINI_API_KEY.trim().length > 10
  );

  return res.status(200).json({
    ok: true,
    aiConfigured: hasGeminiKey,
    contactMode: 'demo',
  });
}
