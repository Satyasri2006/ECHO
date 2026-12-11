/**
 * Vercel Serverless Function: Optional Gemini Reflection Companion
 *
 * Environment variable required on Vercel (Server-side only, NEVER prefixed with VITE_):
 *   GEMINI_API_KEY
 */
declare const process: { env: Record<string, string | undefined> };

interface VercelRequestLike {
  method?: string;
  body?: {
    reflectionText?: string;
    stateWords?: string[];
  };
}

interface VercelResponseLike {
  status: (code: number) => { json: (payload: unknown) => void };
}

const SYSTEM_INSTRUCTION = `You are ECHO's optional gentle reflection companion.
Strict rules:
- Never assume what the user is feeling or why they feel that way.
- Never diagnose, score, grade, or clinically evaluate the user.
- Never give unsolicited advice, fixes, or tidy conclusions.
- Offer at most 2 calm, open-ended questions or gentle observations grounded strictly in the user's own words.
- Keep your reply concise (under 75 words) and warm.`;

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY is not configured in Vercel environment variables yet.',
    });
  }

  const reflectionText = req.body?.reflectionText?.trim();
  if (!reflectionText) {
    return res.status(400).json({ error: 'Reflection text is required.' });
  }

  const stateWords = Array.isArray(req.body?.stateWords) ? req.body!.stateWords : [];
  const userPrompt = [
    stateWords.length > 0 ? `User-chosen words: ${stateWords.join(', ')}` : '',
    `User's reflection: """${reflectionText.slice(0, 2500)}"""`,
    'Respond with 1-2 gentle, non-directive questions the user can freely ignore.',
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: 0.65,
            maxOutputTokens: 180,
          },
        }),
      },
    );

    if (!response.ok) {
      const detail = await response.text();
      return res.status(502).json({ error: 'Gemini API request failed.', detail });
    }

    const payload = (await response.json()) as {
      candidates?: { content?: { parts?: { text?: string }[] } }[];
    };
    const suggestion =
      payload.candidates?.[0]?.content?.parts
        ?.map((p) => p.text ?? '')
        .join('')
        .trim() || '';

    if (!suggestion) {
      return res.status(502).json({ error: 'Empty response from Gemini.' });
    }

    return res.status(200).json({ suggestion });
  } catch {
    return res.status(500).json({ error: 'Unexpected error contacting Gemini API.' });
  }
}
